import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  View,
  ScrollView,
  Pressable,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from "react-native";
import {
  useNavigation,
  useRoute,
  RouteProp,
  useFocusEffect,
} from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import Feather from "@expo/vector-icons/Feather";

import { ScreenWrapper } from "@/components/ScreenWrapper";
// NEW DESIGN trial: light theme for everything but the question screen (white HTML text there)
import {
  NdLightContext,
  lightStylesOf,
  isNdLight,
} from "@/new-design/lightStyles";
import { ThemedText } from "@/components/ThemedText";
import { ParsedText } from "@/components/ParsedText";
import { stripOptionLabels } from "@/utils/option-labels";
import { JiguuColors, Spacing, BorderRadius } from "@/constants/theme";
import { RootStackParamList } from "@/navigation/RootStackNavigator";
import { SUBJECT_THEME, quizSubjectsFor } from "@/utils/quizSubjects";
import { getHomeRoute } from "@/utils/navigation-utils";
import {
  URDU_FONT,
  URDU_FONT_BOLD,
  URDU_OPTION_LETTERS,
  useUrduFonts,
} from "@/utils/urduFont";
import type { QuizQuestion } from "@/utils/quiz-engine";
import { addMistakes } from "@/utils/mistake-book";
import { tierFor, resultSpeech } from "@/utils/result-tiers";
import {
  isQuizVoiceOn,
  questionSpeech,
  resetQuizVoice,
  sayQuiz,
  stopQuizVoice,
} from "@/utils/quiz-voice";
import { QuizVoiceButton } from "@/components/QuizVoiceButton";
import { ConfettiRain, CountUp, PopIn, Pulse, StarRow } from "@/components/ResultFx";
import { caretToSup, supToRaised } from "@/utils/math-text";
import { useIsLandscape } from "@/hooks/useIsLandscape";
import {
  EXAM_SIZES,
  SECONDS_PER_QUESTION,
  ExamChapter,
  ExamRecord,
  buildExam,
  examChapters,
  examSupply,
  getExamHistory,
  saveExam,
} from "@/utils/exam-engine";
// NEW DESIGN trial: its Exam Mode steps pick subject, chapter and time, then open this screen to start
import { useInNewDesign } from "@/new-design/frameContext";
import { ACCENT as ND_ACCENT, READING_BG } from "@/new-design/theme";

const EXAM = ["#7C4DFF", "#536DFE"];
const GREEN = "#4CAF50";
const RED = "#F44336";

const plain = (h: string) =>
  (h || "")
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&int;/g, "∫")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, " ")
    .trim();
// Assertion–Reason and Match-the-list questions keep their line breaks (the question is shown as HTML)
const withBreaks = (s: string) => (s || "").replace(/\n/g, "<br/>");
const mmss = (s: number) => {
  const m = Math.floor(Math.max(0, s) / 60);
  const r = Math.max(0, s) % 60;
  return `${m}:${r < 10 ? "0" : ""}${r}`;
};
const correctIndex = (q: QuizQuestion) =>
  (q.correctAnswer || "A").trim().toUpperCase().charCodeAt(0) - 65;

type Phase = "setup" | "exam" | "result";

export default function ExamScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<RouteProp<RootStackParamList, "Exam">>();
  const className = route.params?.className || "Class 10";
  // landscape: answer options two by two, so a question and its options fit the short screen
  const land = useIsLandscape();
  const subjects = quizSubjectsFor(className).map((m) => m.subject);
  // NEW DESIGN trial: chosen in the new steps (subject, chapter or "all", questions); pink, no purple
  const nd = useInNewDesign();
  const preset = route.params?.size ? route.params : undefined;
  const EXAMC = nd ? ND_ACCENT : EXAM;
  const ndLight = isNdLight(); // the frame remounts this screen on a theme switch

  // ---- setup ----
  const [phase, setPhase] = useState<Phase>("setup");
  // NEW DESIGN trial: light styles in its light theme, except the question screen
  const styles = ndLight && phase !== "exam" ? examLightStyles() : darkStyles;
  const [subject, setSubject] = useState(
    preset?.subject || subjects[0] || "Mathematics",
  );
  const [chapterId, setChapterId] = useState<string | "all">("all");
  const [size, setSize] = useState(preset?.size || 10);
  const [supply, setSupply] = useState<Record<string, number> | null>(null);
  const [history, setHistory] = useState<ExamRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const chapters = useMemo(
    () => examChapters(className, subject),
    [className, subject],
  );
  const isUrdu = subject === "Urdu";
  useUrduFonts(isUrdu);

  useFocusEffect(
    useCallback(() => {
      getExamHistory(className).then(setHistory);
    }, [className]),
  );

  // MCQs per chapter for the chosen subject (chapters without MCQs are not offered)
  useEffect(() => {
    let alive = true;
    setSupply(null);
    setChapterId("all");
    Promise.all(
      chapters.map(async (c) => [c.id, await examSupply([c])] as const),
    ).then((pairs) => {
      if (alive) setSupply(Object.fromEntries(pairs));
    });
    return () => {
      alive = false;
    };
  }, [chapters]);

  const offered = chapters.filter((c) => (supply?.[c.id] || 0) > 0);
  const available =
    chapterId === "all"
      ? offered.reduce((n, c) => n + (supply?.[c.id] || 0), 0)
      : supply?.[chapterId] || 0;
  // keep the chosen size possible for this chapter
  useEffect(() => {
    if (supply && size > available) {
      const fit = [...EXAM_SIZES].reverse().find((n) => n <= available);
      setSize(fit || EXAM_SIZES[0]);
    }
  }, [available, supply]); // eslint-disable-line react-hooks/exhaustive-deps

  // ---- exam ----
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [current, setCurrent] = useState(0);
  const [endAt, setEndAt] = useState(0);
  const [startAt, setStartAt] = useState(0);
  const [left, setLeft] = useState(0);
  const submitted = useRef(false);

  // ---- result ----
  const [result, setResult] = useState<{
    score: number;
    secs: number;
    added: number;
  } | null>(null);

  const start = async (pick?: { chapterId: string; size: number }) => {
    const cid = pick?.chapterId ?? chapterId;
    const chosen =
      cid === "all" ? offered : offered.filter((c) => c.id === cid);
    if (!chosen.length) return;
    setLoading(true);
    const qs = await buildExam(chosen as ExamChapter[], pick?.size ?? size);
    setLoading(false);
    if (!qs.length) {
      Alert.alert(
        "Exam Mode",
        "Questions could not be loaded. Please try again.",
      );
      return;
    }
    const now = Date.now();
    submitted.current = false;
    setQuestions(qs);
    setAnswers(qs.map(() => null));
    setCurrent(0);
    setStartAt(now);
    setEndAt(now + qs.length * SECONDS_PER_QUESTION * 1000);
    setLeft(qs.length * SECONDS_PER_QUESTION);
    setResult(null);
    setPhase("exam");
  };

  // NEW DESIGN trial: start the chosen exam as soon as the chapters' MCQs are counted
  const presetStarted = useRef(false);
  useEffect(() => {
    if (!preset || !supply || presetStarted.current) return;
    presetStarted.current = true;
    const pick = { chapterId: preset.chapterId || "all", size: preset.size! };
    const t = setTimeout(() => {
      setChapterId(pick.chapterId);
      start(pick);
    }, 0);
    return () => clearTimeout(t);
  }, [supply]); // eslint-disable-line react-hooks/exhaustive-deps

  const submit = useCallback(
    async (auto = false) => {
      if (submitted.current) return;
      submitted.current = true;
      const score = questions.reduce(
        (n, q, i) => n + (answers[i] === correctIndex(q) ? 1 : 0),
        0,
      );
      const secs = Math.min(
        Math.round((Date.now() - startAt) / 1000),
        questions.length * SECONDS_PER_QUESTION,
      );
      const wrong = questions.filter(
        (q, i) => answers[i] !== null && answers[i] !== correctIndex(q),
      );
      const added = await addMistakes(
        className,
        wrong.map((q) => ({ subject, q })),
      );
      const chapterName =
        chapterId === "all"
          ? undefined
          : chapters.find((c) => c.id === chapterId)?.name;
      await saveExam({
        cls: className,
        subject,
        chapter: chapterName,
        score,
        total: questions.length,
        secs,
        at: Date.now(),
      });
      setResult({ score, secs, added });
      getExamHistory(className).then(setHistory);
      setPhase("result");
      if (auto)
        Alert.alert("Time's up!", "Your exam was submitted automatically.");
    },
    [questions, answers, startAt, className, subject, chapterId, chapters],
  );

  // 🔊 Quiz voice: reads each question with its options (no right/wrong in an exam); reads the result
  // no voice in Maths (owner rule, as for the chapter Listen button)
  const noVoice = subject === "Mathematics";
  const readQuestion = useCallback(() => {
    const q = questions[current];
    if (!q) return;
    sayQuiz(questionSpeech(current + 1, q.question, stripOptionLabels(q.options), isUrdu), isUrdu ? "ur" : "en");
  }, [questions, current, isUrdu]);
  useEffect(() => {
    if (phase === "exam" && isQuizVoiceOn() && !noVoice) readQuestion();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, current, questions]);
  useEffect(() => {
    if (phase !== "result" || !result) {
      if (phase !== "exam") stopQuizVoice();
      return;
    }
    const total = Math.max(1, questions.length);
    const pct = Math.round((result.score / total) * 100);
    if (noVoice) return;
    const t = setTimeout(() => sayQuiz(resultSpeech(tierFor(pct), result.score, questions.length, false), "en"), 450);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, result]);
  useEffect(() => () => stopQuizVoice(), []);
  // every exam starts with the voice off; nothing carries over to the next quiz
  useEffect(() => {
    resetQuizVoice();
    return resetQuizVoice;
  }, []);

  // timer (from the end time, so it stays right if the app was in the background)
  useEffect(() => {
    if (phase !== "exam") return;
    const t = setInterval(() => {
      const s = Math.ceil((endAt - Date.now()) / 1000);
      setLeft(s);
      if (s <= 0) submit(true);
    }, 1000);
    return () => clearInterval(t);
  }, [phase, endAt, submit]);

  const askSubmit = () => {
    const blank = answers.filter((a) => a === null).length;
    Alert.alert(
      "Submit Exam",
      blank > 0
        ? `You have ${blank} unanswered ${blank === 1 ? "question" : "questions"}. Submit anyway?`
        : "Submit your answers now?",
      [
        { text: "Keep Going", style: "cancel" },
        { text: "Submit", onPress: () => submit(false) },
      ],
    );
  };

  const confirmLeave =
    phase === "exam"
      ? (proceed: () => void) =>
          Alert.alert(
            "Leave Exam",
            "Your answers will be lost. Leave the exam?",
            [
              { text: "Stay", style: "cancel" },
              { text: "Leave", style: "destructive", onPress: proceed },
            ],
          )
      : undefined;

  const theme = SUBJECT_THEME[subject] || SUBJECT_THEME.Mathematics;

  // ---------------------------------------------------------------- setup
  const renderSetup = () => (
    <ScrollView
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <ThemedText style={styles.title}>⏱️ Exam Mode</ThemedText>
        <ThemedText style={styles.sub}>
          A timed test, like the board exam · {className}
        </ThemedText>
      </View>

      <ThemedText style={styles.label}>Subject</ThemedText>
      <View style={styles.chips}>
        {subjects.map((s) => {
          const on = s === subject;
          const t = SUBJECT_THEME[s] || SUBJECT_THEME.Mathematics;
          return (
            <Pressable key={s} onPress={() => setSubject(s)}>
              {on ? (
                <LinearGradient
                  colors={t.colors as any}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.chip}
                >
                  <ThemedText style={styles.chipTextOn}>
                    {t.emoji} {s}
                  </ThemedText>
                </LinearGradient>
              ) : (
                <View style={[styles.chip, styles.chipOff]}>
                  <ThemedText style={styles.chipText}>
                    {t.emoji} {s}
                  </ThemedText>
                </View>
              )}
            </Pressable>
          );
        })}
      </View>

      <ThemedText style={styles.label}>Chapter</ThemedText>
      {!supply ? (
        <ActivityIndicator
          color={theme.colors[0]}
          style={{ marginVertical: Spacing.lg }}
        />
      ) : (
        <View style={styles.chapterList}>
          {[{ id: "all", name: "Whole Subject" }, ...offered].map((c) => {
            const on = c.id === chapterId;
            const n = c.id === "all" ? null : supply[c.id];
            return (
              <Pressable
                key={c.id}
                onPress={() => setChapterId(c.id)}
                style={[
                  styles.chapterRow,
                  on && {
                    borderColor: theme.colors[0],
                    backgroundColor: theme.colors[0] + "22",
                  },
                ]}
              >
                <Feather
                  name={on ? "check-circle" : "circle"}
                  size={18}
                  color={on ? theme.colors[0] : JiguuColors.textSecondary}
                />
                <ThemedText
                  style={[
                    styles.chapterName,
                    isUrdu && c.id !== "all" && styles.urChapterName,
                  ]}
                  numberOfLines={1}
                >
                  {c.name}
                </ThemedText>
                {n !== null && (
                  <ThemedText style={styles.chapterCount}>{n} MCQs</ThemedText>
                )}
              </Pressable>
            );
          })}
        </View>
      )}

      <ThemedText style={styles.label}>Questions</ThemedText>
      <View style={styles.chips}>
        {EXAM_SIZES.map((n) => {
          const ok = !!supply && n <= available;
          const on = n === size && ok;
          return (
            <Pressable key={n} onPress={() => ok && setSize(n)} disabled={!ok}>
              <View
                style={[
                  styles.sizeChip,
                  on && {
                    borderColor: theme.colors[0],
                    backgroundColor: theme.colors[0] + "22",
                  },
                  !ok && { opacity: 0.35 },
                ]}
              >
                <ThemedText style={styles.sizeNum}>{n}</ThemedText>
                <ThemedText style={styles.sizeMin}>{n} min</ThemedText>
              </View>
            </Pressable>
          );
        })}
      </View>

      {/* 🔊 Quiz voice: set it before starting (the same setting as in every quiz) */}
      {!noVoice && (
      <View style={styles.voiceRow}>
        <ThemedText style={styles.voiceText}>🔊 Read questions aloud</ThemedText>
        <QuizVoiceButton />
      </View>
      )}

      <Pressable
        onPress={() => start()}
        disabled={!supply || available === 0 || loading}
        style={({ pressed }) => [
          styles.startWrap,
          pressed && { transform: [{ scale: 0.97 }] },
        ]}
      >
        <LinearGradient
          colors={EXAMC as any}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.start}
        >
          {loading ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <>
              <Feather name="clock" size={18} color="#FFFFFF" />
              <ThemedText style={styles.startText}>
                Start Exam · {size} min
              </ThemedText>
            </>
          )}
        </LinearGradient>
      </Pressable>
      <ThemedText style={styles.note}>
        1 minute per question. You can change answers until you submit. When the
        time is up, the exam is submitted automatically.
      </ThemedText>

      {history.length > 0 && (
        <View style={styles.history}>
          <ThemedText style={styles.label}>Recent Exams</ThemedText>
          {history.slice(0, 5).map((h, i) => {
            const pct = Math.round((h.score / Math.max(1, h.total)) * 100);
            return (
              <View key={i} style={styles.historyRow}>
                <ThemedText style={styles.historyText} numberOfLines={1}>
                  {(SUBJECT_THEME[h.subject]?.emoji || "") + " "}
                  {h.chapter
                    ? `${h.subject} · ${h.chapter}`
                    : `${h.subject} · Whole Subject`}
                </ThemedText>
                <ThemedText
                  style={[
                    styles.historyScore,
                    { color: pct >= 60 ? GREEN : pct >= 40 ? "#FFB300" : RED },
                  ]}
                >
                  {h.score}/{h.total}
                </ThemedText>
              </View>
            );
          })}
        </View>
      )}
    </ScrollView>
  );

  // ---------------------------------------------------------------- exam
  const renderExam = () => {
    const q = questions[current];
    if (!q) return null;
    const answered = answers.filter((a) => a !== null).length;
    const low = left <= 60;
    return (
      <View style={styles.examScreen}>
        <View style={styles.examTop}>
          <View
            style={[styles.timer, nd && styles.ndTimer, low && styles.timerLow]}
          >
            <Feather name="clock" size={16} color={low ? RED : "#FFFFFF"} />
            <ThemedText style={[styles.timerText, low && { color: RED }]}>
              {mmss(left)}
            </ThemedText>
          </View>
          <ThemedText style={styles.examCount}>
            {answered}/{questions.length} answered
          </ThemedText>
          {!noVoice && <QuizVoiceButton onTurnOn={readQuestion} />}
          <Pressable
            onPress={askSubmit}
            style={[
              styles.submitSmall,
              nd && { backgroundColor: ND_ACCENT[1] },
            ]}
          >
            <ThemedText style={styles.submitSmallText}>Submit</ThemedText>
          </Pressable>
        </View>

        {/* question numbers: filled = answered, ring = current */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.dotsStrip}
          contentContainerStyle={styles.dots}
        >
          {questions.map((_, i) => (
            <Pressable
              key={i}
              onPress={() => setCurrent(i)}
              style={[
                styles.dot,
                answers[i] !== null && {
                  backgroundColor: theme.colors[0],
                  borderColor: theme.colors[0],
                },
                i === current && styles.dotCurrent,
              ]}
            >
              <ThemedText style={styles.dotText}>{i + 1}</ThemedText>
            </Pressable>
          ))}
        </ScrollView>

        <ScrollView style={{ flex: 1 }} contentContainerStyle={styles.examBody}>
          <LinearGradient
            colors={theme.colors as any}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.qFrame, land && { marginBottom: 0 }]}
          >
            <View style={[styles.qCard, land && styles.qCardLand]}>
              <ThemedText style={styles.qNum}>
                Question {current + 1}
              </ThemedText>
              {isUrdu ? (
                <ThemedText style={styles.urQ}>{plain(q.question)}</ThemedText>
              ) : (
                <ParsedText style={styles.qText}>{caretToSup(withBreaks(q.question))}</ParsedText>
              )}
            </View>
          </LinearGradient>

          <View style={[styles.optList, land && styles.optGrid, land && isUrdu && styles.rowReverse]}>
          {stripOptionLabels(q.options).map((o, i) => {
            const on = answers[current] === i;
            return (
              <Pressable
                key={i}
                onPress={() =>
                  setAnswers((a) =>
                    a.map((v, j) => (j === current ? (v === i ? null : i) : v)),
                  )
                }
                style={[
                  styles.option,
                  land && styles.optHalf,
                  land && styles.optionLand,
                  isUrdu && styles.rowReverse,
                  on && {
                    borderColor: theme.colors[0],
                    backgroundColor: theme.colors[0] + "26",
                  },
                ]}
              >
                <View
                  style={[
                    styles.badge,
                    on && { backgroundColor: theme.colors[0] },
                  ]}
                >
                  <ThemedText
                    style={[styles.badgeText, isUrdu && styles.urBadge]}
                  >
                    {isUrdu
                      ? URDU_OPTION_LETTERS[i]
                      : String.fromCharCode(65 + i)}
                  </ThemedText>
                </View>
                <View style={{ flex: 1 }}>
                  {isUrdu ? (
                    <ThemedText style={styles.urOption}>
                      {plain(o)}
                    </ThemedText>
                  ) : (
                    <ParsedText style={styles.optionText}>
                      {caretToSup(o)}
                    </ParsedText>
                  )}
                </View>
              </Pressable>
            );
          })}
          </View>
        </ScrollView>

        <View
          style={[
            styles.navRow,
            land && styles.navRowLand,
            // NEW DESIGN trial: clear of the footer's raised Home button (28 px + a small gap)
            nd && !land && { paddingBottom: 40 },
          ]}
        >
          <Pressable
            onPress={() => setCurrent((c) => Math.max(0, c - 1))}
            disabled={current === 0}
            style={[
              styles.navBtn,
              nd && styles.ndNavBtn,
              land && styles.navTight,
              current === 0 && { opacity: 0.35 },
            ]}
          >
            <Feather name="arrow-left" size={18} color="#FFFFFF" />
            <ThemedText style={styles.navText}>Previous</ThemedText>
          </Pressable>
          {current < questions.length - 1 ? (
            <Pressable
              onPress={() => setCurrent((c) => c + 1)}
              style={styles.navBtnMain}
            >
              <LinearGradient
                colors={(nd ? ND_ACCENT : theme.colors) as any}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[styles.navGrad, land && styles.navTight]}
              >
                <ThemedText style={styles.navText}>Next</ThemedText>
                <Feather name="arrow-right" size={18} color="#FFFFFF" />
              </LinearGradient>
            </Pressable>
          ) : (
            <Pressable onPress={askSubmit} style={styles.navBtnMain}>
              <LinearGradient
                colors={EXAMC as any}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[styles.navGrad, land && styles.navTight]}
              >
                <Feather name="check" size={18} color="#FFFFFF" />
                <ThemedText style={styles.navText}>Submit Exam</ThemedText>
              </LinearGradient>
            </Pressable>
          )}
        </View>
      </View>
    );
  };

  // ---------------------------------------------------------------- result
  const renderResult = () => {
    if (!result) return null;
    const total = questions.length;
    const pct = Math.round((result.score / Math.max(1, total)) * 100);
    const blank = answers.filter((a) => a === null).length;
    const wrong = total - result.score - blank;
    // same six result levels as every quiz
    const tier = tierFor(pct);
    const tone = tier.color;
    const perfect = pct === 100 && total > 0;
    // chapter-wise report
    const byChapter: Record<string, { right: number; total: number }> = {};
    questions.forEach((q, i) => {
      const k = q.chapterTitle || "Chapter";
      byChapter[k] = byChapter[k] || { right: 0, total: 0 };
      byChapter[k].total++;
      if (answers[i] === correctIndex(q)) byChapter[k].right++;
    });
    const review = questions
      .map((q, i) => ({ q, i }))
      .filter(({ q, i }) => answers[i] !== correctIndex(q));

    return (
      <View style={{ flex: 1 }}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <PopIn>
        <LinearGradient
          colors={(perfect ? ["#FFF59D", "#FFD700", "#FF8F00"] : [tier.color, tier.color2]) as any}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.resFrame}
        >
          <View style={styles.resCard}>
            <View pointerEvents="none" style={[styles.resHalo, { backgroundColor: tone + "1F" }]} />
            {perfect && (
              <View style={styles.perfectBanner}>
                <ThemedText style={styles.perfectBannerText}>🎊 Congratulations! 🎊</ThemedText>
              </View>
            )}
            <Pulse strong={perfect}>
              <View style={[styles.resBadge, { borderColor: tone, backgroundColor: tone + "2E" }]}>
                <ThemedText style={styles.resBadgeEmoji}>{tier.emoji}</ThemedText>
              </View>
            </Pulse>
            <ThemedText style={[styles.resTitle, { color: tone, textShadowColor: tone + "88" }]}>
              {tier.title}
            </ThemedText>
            <StarRow count={tier.stars} color={tone} />
            <ThemedText style={styles.resMessage}>{tier.message}</ThemedText>
            <ThemedText style={styles.resSub}>
              {subject}
              {chapterId === "all"
                ? " · Whole Subject"
                : ` · ${chapters.find((c) => c.id === chapterId)?.name || ""}`}
            </ThemedText>
            <View style={[styles.ring, { borderColor: tone }]}>
              <CountUp value={pct} format={(n) => `${n}%`} style={styles.ringPct} />
              <ThemedText style={styles.ringSub}>
                {result.score} / {total}
              </ThemedText>
            </View>
            <View style={styles.stats}>
              <View style={styles.stat}>
                <ThemedText style={[styles.statNum, { color: GREEN }]}>
                  ✓ {result.score}
                </ThemedText>
                <ThemedText style={styles.statLabel}>Correct</ThemedText>
              </View>
              <View style={styles.stat}>
                <ThemedText style={[styles.statNum, { color: RED }]}>
                  ✗ {wrong}
                </ThemedText>
                <ThemedText style={styles.statLabel}>Wrong</ThemedText>
              </View>
              <View style={styles.stat}>
                <ThemedText style={styles.statNum}>– {blank}</ThemedText>
                <ThemedText style={styles.statLabel}>Skipped</ThemedText>
              </View>
              <View style={styles.stat}>
                <ThemedText style={styles.statNum}>
                  {mmss(result.secs)}
                </ThemedText>
                <ThemedText style={styles.statLabel}>Time</ThemedText>
              </View>
            </View>
            {result.added > 0 && (
              <ThemedText style={styles.added}>
                📕 {result.added}{" "}
                {result.added === 1 ? "question" : "questions"} added to your
                Mistake Book
              </ThemedText>
            )}
          </View>
        </LinearGradient>
        </PopIn>

        {Object.keys(byChapter).length > 1 && (
          <View style={styles.section}>
            <ThemedText style={styles.label}>Chapter Report</ThemedText>
            {Object.entries(byChapter)
              .sort((a, b) => a[1].right / a[1].total - b[1].right / b[1].total)
              .map(([name, r]) => {
                const p = r.right / r.total;
                const c = p >= 0.75 ? GREEN : p >= 0.5 ? "#FFB300" : RED;
                return (
                  <View key={name} style={styles.repRow}>
                    <View style={styles.repTop}>
                      <ThemedText
                        style={[styles.repName, isUrdu && styles.urChapterName]}
                        numberOfLines={1}
                      >
                        {name}
                      </ThemedText>
                      <ThemedText style={[styles.repScore, { color: c }]}>
                        {r.right}/{r.total}
                      </ThemedText>
                    </View>
                    <View style={styles.bar}>
                      <View
                        style={[
                          styles.barFill,
                          {
                            width: `${Math.round(p * 100)}%`,
                            backgroundColor: c,
                          },
                        ]}
                      />
                    </View>
                  </View>
                );
              })}
          </View>
        )}

        {review.length > 0 && (
          <View style={styles.section}>
            <ThemedText style={styles.label}>Review Answers</ThemedText>
            {review.map(({ q, i }) => {
              const ci = correctIndex(q);
              const mine = answers[i];
              const opts = stripOptionLabels(q.options);
              // maths as in a notebook: powers raised; a power with no raised characters stays HTML
              const ansLine = (label: string, k: number | null, color: string) => {
                if (k === null)
                  return (
                    <ThemedText style={[styles.revLine, { color }, isUrdu && styles.urRevLine]}>
                      {`${label}: not answered`}
                    </ThemedText>
                  );
                const r = supToRaised(caretToSup(opts[k] || ""));
                return !isUrdu && r.html ? (
                  <ParsedText
                    style={styles.revLine}
                    tagsStyles={{ body: { color, fontSize: 13.5, lineHeight: 19 } }}
                  >
                    {`${label}: ${r.text}`}
                  </ParsedText>
                ) : (
                  <ThemedText style={[styles.revLine, { color }, isUrdu && styles.urRevLine]}>
                    {`${label}: ${plain(r.text)}`}
                  </ThemedText>
                );
              };
              return (
                <View key={i} style={styles.revCard}>
                  <ThemedText style={styles.revNum}>
                    Question {i + 1}
                  </ThemedText>
                  {isUrdu ? (
                    <ThemedText style={styles.urRevQ}>
                      {plain(q.question)}
                    </ThemedText>
                  ) : (
                    <ParsedText style={styles.revQ}>{caretToSup(withBreaks(q.question))}</ParsedText>
                  )}
                  {ansLine("Your answer", mine, RED)}
                  {ansLine("Correct answer", ci, GREEN)}
                </View>
              );
            })}
          </View>
        )}

        <Pressable
          onPress={() => (preset ? navigation.goBack() : setPhase("setup"))}
          style={({ pressed }) => [
            styles.startWrap,
            pressed && { transform: [{ scale: 0.97 }] },
          ]}
        >
          <LinearGradient
            colors={EXAMC as any}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.start}
          >
            <Feather name="refresh-cw" size={18} color="#FFFFFF" />
            <ThemedText style={styles.startText}>New Exam</ThemedText>
          </LinearGradient>
        </Pressable>
      </ScrollView>
      {perfect && <ConfettiRain />}
      </View>
    );
  };

  // NEW DESIGN trial: a chosen exam shows a spinner, not the old setup, until it starts
  const renderStart = () =>
    preset ? (
      <ActivityIndicator
        color={ND_ACCENT[0]}
        size="large"
        style={{ flex: 1 }}
      />
    ) : (
      renderSetup()
    );

  // NEW DESIGN trial: the question screen stays dark in the light theme (white question HTML)
  const renderExamPhase = () =>
    ndLight ? (
      <NdLightContext.Provider value={false}>
        <View style={{ flex: 1, backgroundColor: READING_BG }}>
          {renderExam()}
        </View>
      </NdLightContext.Provider>
    ) : (
      renderExam()
    );

  return (
    <ScreenWrapper
      showBackButton
      homeRoute={getHomeRoute(className)}
      confirmLeave={confirmLeave}
      focusLandscape={phase === "exam"}
    >
      {phase === "setup"
        ? renderStart()
        : phase === "exam"
          ? renderExamPhase()
          : renderResult()}
    </ScreenWrapper>
  );
}

const darkStyles = StyleSheet.create({
  content: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.lg,
    paddingBottom: Spacing["3xl"],
  },
  header: { alignItems: "center", marginBottom: Spacing.lg },
  voiceRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 8,
    paddingHorizontal: 14,
    marginBottom: Spacing.md,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: "rgba(0, 229, 255, 0.35)",
    backgroundColor: "rgba(0, 229, 255, 0.07)",
  },
  voiceText: { color: "#FFFFFF", fontSize: 14.5, fontFamily: "NotoSans_700Bold" },
  title: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 22,
    lineHeight: 30,
    color: "#FFFFFF",
  },
  sub: {
    fontFamily: "NotoSans_400Regular",
    fontSize: 13.5,
    lineHeight: 19,
    color: "#B3A6FF",
    marginTop: 2,
    textAlign: "center",
  },
  label: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 14,
    lineHeight: 20,
    color: JiguuColors.textSecondary,
    marginTop: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: Spacing.sm },
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: BorderRadius.full,
  },
  chipOff: { borderWidth: 1, borderColor: JiguuColors.border },
  chipText: {
    fontFamily: "NotoSans_600SemiBold",
    fontSize: 13.5,
    lineHeight: 19,
    color: JiguuColors.textSecondary,
  },
  chipTextOn: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 13.5,
    lineHeight: 19,
    color: "#FFFFFF",
  },
  chapterList: { gap: 6 },
  chapterRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    paddingVertical: 10,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    borderColor: JiguuColors.border,
    backgroundColor: "#141A2B",
  },
  chapterName: {
    flex: 1,
    fontFamily: "NotoSans_600SemiBold",
    fontSize: 14,
    lineHeight: 20,
    color: "#FFFFFF",
  },
  urChapterName: {
    fontFamily: URDU_FONT,
    fontSize: 14,
    lineHeight: 30,
    textAlign: "right",
    writingDirection: "rtl",
  },
  chapterCount: {
    fontFamily: "NotoSans_400Regular",
    fontSize: 12,
    lineHeight: 16,
    color: JiguuColors.textSecondary,
  },
  sizeChip: {
    width: 76,
    paddingVertical: 10,
    alignItems: "center",
    borderRadius: BorderRadius.sm,
    borderWidth: 1.5,
    borderColor: JiguuColors.border,
    backgroundColor: "#141A2B",
  },
  sizeNum: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 20,
    lineHeight: 26,
    color: "#FFFFFF",
  },
  sizeMin: {
    fontFamily: "NotoSans_400Regular",
    fontSize: 11.5,
    lineHeight: 16,
    color: JiguuColors.textSecondary,
  },
  startWrap: {
    marginTop: Spacing.xl,
    borderRadius: BorderRadius.lg,
    shadowColor: "#7C4DFF",
    shadowOpacity: 0.5,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
  },
  start: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.lg,
    minHeight: 56,
  },
  startText: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 17,
    lineHeight: 24,
    color: "#FFFFFF",
  },
  note: {
    fontFamily: "NotoSans_400Regular",
    fontSize: 12.5,
    lineHeight: 18,
    color: JiguuColors.textSecondary,
    textAlign: "center",
    marginTop: Spacing.md,
  },
  history: { marginTop: Spacing.md },
  historyRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: JiguuColors.border,
  },
  historyText: {
    flex: 1,
    fontFamily: "NotoSans_400Regular",
    fontSize: 13.5,
    lineHeight: 19,
    color: "#FFFFFF",
  },
  historyScore: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 14,
    lineHeight: 20,
  },

  examScreen: {
    flex: 1,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
  },
  examTop: { flexDirection: "row", alignItems: "center", gap: Spacing.sm },
  timer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: BorderRadius.full,
    borderWidth: 1.5,
    borderColor: "#7C4DFF",
    backgroundColor: "rgba(124,77,255,0.15)",
  },
  ndNavBtn: {
    borderColor: ND_ACCENT[0],
    backgroundColor: "rgba(240,98,181,0.14)",
  },
  ndTimer: {
    borderColor: ND_ACCENT[0],
    backgroundColor: "rgba(240,98,181,0.15)",
  },
  timerLow: { borderColor: RED, backgroundColor: "rgba(244,67,54,0.15)" },
  timerText: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 16,
    lineHeight: 22,
    color: "#FFFFFF",
  },
  examCount: {
    flex: 1,
    fontFamily: "NotoSans_400Regular",
    fontSize: 13,
    lineHeight: 18,
    color: JiguuColors.textSecondary,
    textAlign: "center",
  },
  submitSmall: {
    paddingVertical: 6,
    paddingHorizontal: 14,
    borderRadius: BorderRadius.full,
    backgroundColor: "#7C4DFF",
  },
  submitSmallText: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 14,
    lineHeight: 20,
    color: "#FFFFFF",
  },
  dotsStrip: { flexGrow: 0, flexShrink: 0 },
  dots: { gap: 6, paddingVertical: Spacing.sm },
  dot: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: JiguuColors.border,
  },
  dotCurrent: { borderColor: "#FFFFFF", borderWidth: 2 },
  dotText: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 12,
    lineHeight: 16,
    color: "#FFFFFF",
  },
  examBody: { paddingBottom: Spacing.lg, gap: Spacing.sm },
  optList: { gap: Spacing.sm },
  optGrid: { flexDirection: "row", flexWrap: "wrap" },
  // two per row; with an odd count the last one takes the whole row
  optHalf: { flexGrow: 1, flexBasis: "45%" },
  qFrame: {
    borderRadius: BorderRadius.md,
    padding: 1.5,
    marginBottom: Spacing.sm,
  },
  qCard: {
    backgroundColor: "#141A2B",
    borderRadius: BorderRadius.md - 1.5,
    padding: Spacing.lg,
  },
  qNum: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 12.5,
    lineHeight: 17,
    color: JiguuColors.textSecondary,
    marginBottom: 4,
  },
  qText: {
    fontFamily: "NotoSans_600SemiBold",
    fontSize: 16,
    lineHeight: 24,
    color: "#FFFFFF",
  },
  urQ: {
    fontFamily: URDU_FONT_BOLD,
    fontSize: 17,
    lineHeight: 40,
    color: "#FFFFFF",
    textAlign: "right",
    writingDirection: "rtl",
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
    borderWidth: 1.5,
    borderColor: JiguuColors.border,
    backgroundColor: "#141A2B",
  },
  rowReverse: { flexDirection: "row-reverse" },
  badge: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: JiguuColors.surfaceLight,
  },
  badgeText: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 14,
    lineHeight: 20,
    color: "#FFFFFF",
  },
  urBadge: { fontFamily: URDU_FONT, fontSize: 12, lineHeight: 26 },
  optionText: {
    fontFamily: "NotoSans_400Regular",
    fontSize: 15,
    lineHeight: 22,
    color: "#FFFFFF",
  },
  urOption: {
    fontFamily: URDU_FONT,
    fontSize: 15,
    lineHeight: 36,
    color: "#FFFFFF",
    textAlign: "right",
    writingDirection: "rtl",
  },
  navRow: {
    flexDirection: "row",
    gap: Spacing.md,
    paddingVertical: Spacing.md,
  },
  navBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    borderColor: JiguuColors.border,
  },
  navBtnMain: { flex: 1 },
  // landscape: slimmer rows, so the question and its options get more of the short screen
  navRowLand: { paddingVertical: Spacing.xs + 2 },
  navTight: { paddingVertical: Spacing.sm },
  qCardLand: { paddingVertical: Spacing.sm + 2, paddingHorizontal: Spacing.md },
  optionLand: { paddingVertical: Spacing.sm },
  navGrad: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.sm,
  },
  navText: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 15,
    lineHeight: 21,
    color: "#FFFFFF",
  },

  resFrame: { borderRadius: BorderRadius.md + 2, padding: 2.5 },
  resCard: {
    backgroundColor: JiguuColors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.xl,
    alignItems: "center",
    overflow: "hidden",
  },
  resHalo: {
    position: "absolute",
    top: -150,
    alignSelf: "center",
    width: 340,
    height: 340,
    borderRadius: 170,
  },
  perfectBanner: {
    backgroundColor: "rgba(255, 215, 0, 0.16)",
    borderColor: "#FFD700",
    borderWidth: 1.5,
    borderRadius: BorderRadius.full,
    paddingHorizontal: 16,
    paddingVertical: 4,
    marginBottom: 8,
  },
  perfectBannerText: { color: "#FFD700", fontSize: 15, fontFamily: "NotoSans_700Bold", textAlign: "center" },
  resBadge: {
    width: 84,
    height: 84,
    borderRadius: 42,
    borderWidth: 2.5,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.sm,
  },
  resBadgeEmoji: { fontSize: 42, lineHeight: 52 },
  resTitle: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 23,
    lineHeight: 31,
    textAlign: "center",
    marginBottom: 6,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  resMessage: {
    color: "#CBD5E1",
    fontSize: 14.5,
    lineHeight: 21,
    textAlign: "center",
    marginBottom: 8,
    paddingHorizontal: 4,
  },
  resSub: {
    fontFamily: "NotoSans_400Regular",
    fontSize: 13.5,
    lineHeight: 19,
    color: JiguuColors.textSecondary,
    marginTop: 2,
    textAlign: "center",
  },
  ring: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 6,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: Spacing.lg,
  },
  ringPct: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 28,
    lineHeight: 36,
    color: "#FFFFFF",
  },
  ringSub: {
    fontFamily: "NotoSans_400Regular",
    fontSize: 13,
    lineHeight: 18,
    color: JiguuColors.textSecondary,
  },
  stats: {
    flexDirection: "row",
    alignSelf: "stretch",
    justifyContent: "space-around",
  },
  stat: { alignItems: "center" },
  statNum: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 16,
    lineHeight: 22,
    color: "#FFFFFF",
  },
  statLabel: {
    fontFamily: "NotoSans_400Regular",
    fontSize: 12,
    lineHeight: 16,
    color: JiguuColors.textSecondary,
  },
  added: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 13.5,
    lineHeight: 19,
    color: "#FF8A80",
    marginTop: Spacing.lg,
    textAlign: "center",
  },
  section: { marginTop: Spacing.md },
  repRow: { marginBottom: Spacing.md },
  repTop: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    marginBottom: 4,
  },
  repName: {
    flex: 1,
    fontFamily: "NotoSans_600SemiBold",
    fontSize: 14,
    lineHeight: 20,
    color: "#FFFFFF",
  },
  repScore: { fontFamily: "NotoSans_700Bold", fontSize: 14, lineHeight: 20 },
  bar: {
    height: 6,
    borderRadius: 3,
    backgroundColor: JiguuColors.surfaceLight,
    overflow: "hidden",
  },
  barFill: { height: 6, borderRadius: 3 },
  revCard: {
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
    backgroundColor: "#141A2B",
    borderWidth: 1,
    borderColor: JiguuColors.border,
    marginBottom: Spacing.sm,
  },
  revNum: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 12.5,
    lineHeight: 17,
    color: JiguuColors.textSecondary,
  },
  revQ: {
    fontFamily: "NotoSans_600SemiBold",
    fontSize: 14.5,
    lineHeight: 21,
    color: "#FFFFFF",
    marginVertical: 4,
  },
  urRevQ: {
    fontFamily: URDU_FONT_BOLD,
    fontSize: 15,
    lineHeight: 34,
    color: "#FFFFFF",
    textAlign: "right",
    writingDirection: "rtl",
  },
  revLine: {
    fontFamily: "NotoSans_600SemiBold",
    fontSize: 13.5,
    lineHeight: 19,
    marginTop: 2,
  },
  urRevLine: { textAlign: "right" },
});

// NEW DESIGN trial: the light copy of the styles (made once, on first use)
let lightCopy: typeof darkStyles | null = null;
function examLightStyles() {
  if (!lightCopy)
    lightCopy = lightStylesOf(darkStyles, [
      "chipTextOn",
      "startText",
      "submitSmallText",
      "badgeText",
      "navText",
    ]);
  return lightCopy;
}
