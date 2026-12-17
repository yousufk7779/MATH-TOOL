import React, { useState, useCallback, useEffect, useRef } from "react";
import {
  StyleSheet,
  View,
  ScrollView,
  Pressable,
  Alert,
  Modal,
  ActivityIndicator,
} from "react-native";
import { useNavigation, useRoute, RouteProp, useFocusEffect } from "@react-navigation/native";
import Feather from "@expo/vector-icons/Feather";
import { LinearGradient } from "expo-linear-gradient";

import { ScreenWrapper } from "@/components/ScreenWrapper";
// NEW DESIGN trial: light theme (light styles, inline colours through ndText / ndBg)
import {
  isNdLight,
  lightStylesOf,
  ndBg,
  ndText,
} from "@/new-design/lightStyles";
import { ThemedText } from "@/components/ThemedText";
import {
  JiguuColors,
  Spacing,
  Typography,
  BorderRadius,
} from "@/constants/theme";
import { ParsedText } from "@/components/ParsedText";
import { generateQuizAsync, QuizQuestion } from "@/utils/quiz-engine";
import { getHomeRoute } from "@/utils/navigation-utils";
import { recordQuiz } from "@/utils/progress-storage";
import { getTodaySet, finishToday, followClass, DailyQuestion } from "@/utils/daily-challenge";
import {
  addMistakes,
  getMistakes,
  practiceSet,
  recordPractice,
  PracticeQuestion,
  RIGHT_TO_CLEAR,
  MISTAKE_CLASSES,
} from "@/utils/mistake-book";
import { SUBJECT_THEME, baseClass, isSeniorClass, quizSubjectsFor } from "@/utils/quizSubjects";
// NEW DESIGN trial: main buttons in JiGUU pink, no purple
import { useInNewDesign } from "@/new-design/frameContext";
import { ACCENT as ND_ACCENT, PINK } from "@/new-design/theme";
import { stripOptionLabels } from "@/utils/option-labels";
import { RootStackParamList } from "@/navigation/RootStackNavigator";
import { generateChapterQuiz, hasChapterQuiz } from "@/utils/languageQuiz";
import { URDU_FONT, URDU_FONT_BOLD, toUrduDigits, urduTextBox, useUrduFonts } from "@/utils/urduFont";
import { tierFor, resultSpeech } from "@/utils/result-tiers";
import {
  answerSpeech,
  isQuizVoiceOn,
  resetQuizVoice,
  questionSpeech,
  sayQuiz,
  setQuizVoice,
  stopQuizVoice,
  useQuizVoice,
} from "@/utils/quiz-voice";
import { QuizVoiceButton } from "@/components/QuizVoiceButton";
import { ConfettiRain, CountUp, PopIn, Pulse, StarRow } from "@/components/ResultFx";
import { caretToSup, supToRaised } from "@/utils/math-text";
import { useIsLandscape } from "@/hooks/useIsLandscape";

type QuizState = "menu" | "active" | "result";

// Quiz look & feel — all local: colours, Feather icons (bundled font) and emoji (the phone's own font). No network.
const QUIZ_GREEN = "#22C55E";
const QUIZ_RED = "#EF4444";
// A / B / C / D badge colours
const LETTER_COLORS = ["#F59E0B", "#14B8A6", "#8B5CF6", "#EC4899"];
// NEW DESIGN trial: the footer's raised Home button reaches 28 px into the screen. Keep that much
// (plus a small gap) free at the bottom, and let the explanation and Next follow straight after the
// options instead of sitting at the very bottom behind it.
const ndQuizRoom = { paddingBottom: 40 };
// NEW DESIGN trial: secondary result buttons in JiGUU pink (outline)
const ndSecondary = {
  backgroundColor: "rgba(240,98,181,0.12)",
  borderWidth: 1.5,
  borderColor: "#F062B5",
};
// NEW DESIGN trial: the same badges without the purple C
const ND_LETTER_COLORS = ["#F59E0B", "#14B8A6", "#3B82F6", "#EC4899"];
// Quiz menu sizes: tools row, gaps, and the tallest a subject tile gets (below TILE_COMPACT it turns compact)
const TOOLS_H = 64;
const TOOLS_H_LAND = 44;
const MENU_PAD = Spacing.md;
const MENU_GAP = Spacing.lg;
const GRID_GAP = Spacing.md;
const TILE_MAX = 88;
const TILE_COMPACT = 66;
// Progress "weak spot" for a wrong answer: its chapter, or the area when the bank only has a generic title
const AREA_LABEL: Record<string, string> = {
  physics: "Physics",
  chemistry: "Chemistry",
  life: "Biology",
  history: "History",
  geography: "Geography",
  civics: "Civics",
  economics: "Economics",
};
const weakLabel = (q: QuizQuestion) => {
  const t = (q.chapterTitle || "").trim();
  if (t && !/basics$/i.test(t)) return t;
  return AREA_LABEL[(q.subject || "").toLowerCase()] || "";
};
// Urdu quiz: option letters and praise (result-card words: utils/result-tiers.ts)
const URDU_LETTERS = ["الف", "ب", "ج", "د"];
const URDU_PRAISE = ["شاباش!", "بہت خوب!", "زبردست!", "عمدہ!", "کمال کر دیا!"];
// Nastaliq ک / گ at the start of right-aligned text reaches past the box edge: no-break spaces give it room
const edgeSafe = (t: string) => (/^[کگ]/.test(t) ? "\u00A0\u00A0\u00A0\u00A0" + t : t);
const PRAISE = ["Great work!", "Well done!", "Excellent!", "Super!", "Brilliant!", "Nicely done!"];
// Feedback line is plain text: drop HTML tags and the common entities
const plainText = (s: string) =>
  s
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&int;/g, "∫")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
// Assertion–Reason and Match-the-list questions keep their line breaks (the question is shown as HTML)
const withBreaks = (s: string) => (s || "").replace(/\n/g, "<br/>");

export default function QuizScreen() {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<RootStackParamList, "Quiz">>();
  const className = route.params?.className;
  // landscape: options two by two, and the answer feedback beside the Next button, so a question fits
  const land = useIsLandscape();
  // Daily Challenge (from the first screen): today's 10 mixed-subject questions, no subject menu
  const daily = !!route.params?.daily;
  // Mistake practice (from My Mistake Book): one subject's mistakes, or "all"
  const practice = route.params?.mistakes;
  const mixed = daily || !!practice;
  // NEW DESIGN trial: a subject tile opens this screen with the subject chosen; its quiz starts at once
  const preset = route.params?.subject;
  const direct = mixed || !!preset;
  const nd = useInNewDesign();
  // NEW DESIGN trial: light styles in its light theme, except the question screen
  const ndLight = isNdLight(); // the frame remounts this screen on a theme switch
  // every quiz starts with the voice off; nothing carries over to the next quiz
  useEffect(() => {
    resetQuizVoice();
    return resetQuizVoice;
  }, []);

  const [viewState, setViewState] = useState<QuizState>("menu");
  // NEW DESIGN trial: in its light theme every part of the quiz is light, the question screen too
  const styles = ndLight ? quizLightStyles() : darkStyles;
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [loading, setLoading] = useState(false);
  const [quizSubject, setQuizSubject] = useState("Mathematics");
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [praise, setPraise] = useState(PRAISE[0]);
  // result card line: best score so far in this subject (from My Progress)
  const [bestInfo, setBestInfo] = useState<{ best: number; isNew: boolean } | null>(null);
  // English/Urdu quizzes come from chapter MCQs (with explanations); Urdu is right-to-left Nastaliq
  // Daily Challenge and mistake practice mix subjects: colours and right-to-left Urdu follow the current question
  const dailySubject = mixed
    ? (questions[currentQuestionIndex] as DailyQuestion | undefined)?.quizSubject
    : undefined;
  const isUrdu = mixed ? viewState === "active" && dailySubject === "Urdu" : quizSubject === "Urdu";
  const [dailyResult, setDailyResult] = useState<{ streak: number; counted: boolean } | null>(null);
  // questions this quiz added to the Mistake Book, and mistakes this practice cleared from it
  const [mistakesAdded, setMistakesAdded] = useState(0);
  const [mistakesCleared, setMistakesCleared] = useState<number | null>(null);
  // Quiz menu: how many mistakes this class has
  const [mistakeTotal, setMistakeTotal] = useState(0);
  // quizzes built from chapter MCQs carry explanations: give the feedback line room for 3 lines
  const explanationQuiz = questions.some((q) => !!q.explanation);
  useUrduFonts(isUrdu || mixed);

  // 🔊 Quiz voice (one ON/OFF setting for every quiz): reads each question with its options, says if the
  // answer was right, and reads the result card
  const voiceOn = useQuizVoice();
  // no voice in Maths (owner's rule, same as the chapter Listen button): no button, nothing read out
  const isMathsQ = (dailySubject || quizSubject) === "Mathematics";
  const readQuestion = useCallback(() => {
    const q = questions[currentQuestionIndex];
    if (!q) return;
    if (isMathsQ) {
      stopQuizVoice();
      return;
    }
    sayQuiz(
      questionSpeech(currentQuestionIndex + 1, q.question, stripOptionLabels(q.options), isUrdu),
      isUrdu ? "ur" : "en",
    );
  }, [questions, currentQuestionIndex, isUrdu, isMathsQ]);
  useEffect(() => {
    if (viewState === "active" && isQuizVoiceOn()) readQuestion();
    // a new question is read when it appears (turning the voice on reads the current one: see the button)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [viewState, currentQuestionIndex, questions]);
  // leaving the screen stops the voice
  useEffect(() => () => stopQuizVoice(), []);
  // result card opens: the voice reads the result (a moment later, once the card has popped in)
  useEffect(() => {
    if (viewState !== "result" || !questions.length) return;
    if (!mixed && quizSubject === "Mathematics") return; // Maths quiz: no voice
    const pct = Math.round((score / questions.length) * 100);
    const t = setTimeout(
      () => sayQuiz(resultSpeech(tierFor(pct), score, questions.length, isUrdu), isUrdu ? "ur" : "en"),
      450,
    );
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [viewState]);
  // question/options area: scrolls only if its content is taller than the space it has
  const midScrollRef = useRef<any>(null);
  const [midBoxH, setMidBoxH] = useState(0);
  const [midContentH, setMidContentH] = useState(0);
  // NEW DESIGN trial: the room for question + bottom panel, and the bottom panel's height (see quizArea)
  const [areaH, setAreaH] = useState(0);
  const [bottomH, setBottomH] = useState(0);
  // Quiz menu: height of the space between header and footer (the tiles are sized to fit it)
  const [menuH, setMenuH] = useState(0);

  const startQuiz = useCallback(
    async (subject: string = "Mathematics") => {

      if (
        className &&
        !["Class 7", "Class 8", "Class 9", "Class 10", "Class 11", "Class 12"].includes(className)
      ) {
        Alert.alert(
          "Quiz Coming Soon",
          `Quiz content for ${className} is coming soon!`,
        );
        return;
      }

      setLoading(true);
      try {
        // 10 random questions: from every chapter's MCQs where the class has them (English and
        // Urdu for Class 7-10, Social Science for Class 7-8, every Class 11-12 subject), otherwise
        // from the subject quiz banks
        const cls = className || "Class 10";
        const newQuestions = hasChapterQuiz(cls, subject)
          ? await generateChapterQuiz(subject, cls, 10)
          : await generateQuizAsync(10, subject, cls);
        if (newQuestions.length === 0) {
          Alert.alert("Error", "No questions available to generate a quiz.");
          return;
        }
        setQuizSubject(subject);
        setMistakesAdded(0);
        setAnswers([]);
        setBestInfo(null);
        setViewState("menu");
        setQuestions(newQuestions);
        setCurrentQuestionIndex(0);
        setScore(0);
        setViewState("active");
        setSelectedIndex(null);
        setShowAnswer(false);
      } catch (e) {
        console.error(e);
        Alert.alert("Error", "Failed to start quiz.");
      } finally {
        setLoading(false);
      }
    },
    [className],
  );

  // NEW DESIGN trial: start the chosen subject's quiz straight away
  useEffect(() => {
    if (!preset) return;
    const t = setTimeout(() => startQuiz(preset), 0);
    return () => clearTimeout(t);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!daily) return;
    let alive = true;
    setLoading(true);
    getTodaySet()
      .then((set) => {
        if (!alive) return;
        if (!set || !set.questions.length) {
          Alert.alert("Daily Challenge", "Questions could not be loaded. Please try again.");
          navigation.goBack();
          return;
        }
        setQuestions(set.questions);
        setCurrentQuestionIndex(0);
        setScore(0);
        setAnswers([]);
        setSelectedIndex(null);
        setShowAnswer(false);
        setDailyResult(null);
        setMistakesAdded(0);
        setViewState("active");
      })
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [daily]); // eslint-disable-line react-hooks/exhaustive-deps

  const loadPractice = useCallback(async () => {
    if (!practice) return;
    setLoading(true);
    const set = await practiceSet(className || "Class 10", practice, 10);
    setLoading(false);
    if (!set.length) {
      Alert.alert("My Mistake Book", "No mistakes left to practise. Well done!");
      navigation.goBack();
      return;
    }
    setQuestions(set);
    setCurrentQuestionIndex(0);
    setScore(0);
    setAnswers([]);
    setSelectedIndex(null);
    setShowAnswer(false);
    setMistakesCleared(null);
    setViewState("active");
  }, [practice, className]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    loadPractice();
  }, [loadPractice]);

  // Quiz menu button: refresh the mistake count whenever the menu shows
  useFocusEffect(
    useCallback(() => {
      if (mixed || !MISTAKE_CLASSES.includes(className || "Class 10")) return;
      let alive = true;
      getMistakes(className || "Class 10").then((m) => alive && setMistakeTotal(m.length));
      return () => {
        alive = false;
      };
    }, [mixed, className, viewState]),
  );

  // One question per screen: tapping an option only reveals the feedback; the learner moves on with "Next Question"
  const handleOptionSelect = (optionIndex: number) => {
    if (showAnswer) return;

    const currentQ = questions[currentQuestionIndex];
    const selectedLetter = String.fromCharCode(65 + optionIndex); // 'A', 'B', 'C', 'D'
    const isCorrect =
      selectedLetter.toUpperCase() ===
      (currentQ.correctAnswer || "").trim().toUpperCase();

    setSelectedIndex(optionIndex);
    setShowAnswer(true);
    setAnswers((a) => [...a, isCorrect]);
    const list = isUrdu ? URDU_PRAISE : PRAISE;
    const p = list[Math.floor(Math.random() * list.length)];
    if (isCorrect) {
      setScore((s) => s + 1);
      setPraise(p);
    }
    const correctIdx = (currentQ.correctAnswer || "").trim().toUpperCase().charCodeAt(0) - 65;
    if (!isMathsQ) sayQuiz(
      answerSpeech(isCorrect, p, correctIdx, stripOptionLabels(currentQ.options)[correctIdx] || "", isUrdu),
      isUrdu ? "ur" : "en",
    );
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex((i) => i + 1);
      setSelectedIndex(null);
      setShowAnswer(false);
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = async () => {
    const wrongQs = questions.filter((_, i) => answers[i] === false);
    if (practice) {
      const cleared = await recordPractice(
        className || "Class 10",
        questions.map((q, i) => ({
          key: (q as PracticeQuestion).mistakeKey,
          correct: answers[i] === true,
        })),
      );
      setMistakesCleared(cleared);
      setViewState("result");
      return;
    }
    if (daily) {
      setMistakesAdded(
        await addMistakes(
          baseClass(className || ""),
          wrongQs.map((q) => ({ subject: (q as DailyQuestion).quizSubject, q })),
        ),
      );
      const r = await finishToday(score);
      setDailyResult({ streak: r.streak, counted: r.counted });
      setViewState("result");
      return;
    }
    setMistakesAdded(
      await addMistakes(className || "Class 10", wrongQs.map((q) => ({ subject: quizSubject, q }))),
    );
    // the Daily Challenge card follows the class (and Class 11/12 stream) of this quiz
    followClass(className || "Class 10", quizSubject);
    const wrong = questions.filter((_, i) => answers[i] === false).map(weakLabel).filter(Boolean);
    const { previousBest } = await recordQuiz({
      s: quizSubject,
      c: className || "Class 10",
      sc: score,
      t: questions.length,
      w: wrong,
    });
    setBestInfo({
      best: Math.max(score, previousBest ?? 0),
      isNew: previousBest !== null && score > previousBest,
    });
    setViewState("result");
  };

  const handleQuitQuiz = () => {
    Alert.alert(
      "Quit Quiz",
      "Are you sure you want to quit? Your progress will be lost.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Quit",
          style: "destructive",
          onPress: () => {
            stopQuizVoice();
            if (direct) navigation.goBack();
            else setViewState("menu");
          },
        },
      ],
    );
  };

  // Subjects top to bottom: English, Mathematics, Urdu, Science, Social Science — each only where the class has it
  // (Class 11–12: English, Mathematics, Physics, Chemistry, Biology, Education, Political Science)
  const menuSubjects = quizSubjectsFor(className || "Class 10");
  const senior = isSeniorClass(className || "");

  // a subject tile starts its quiz straight away (10 questions from all of the subject's chapters)
  const openQuizMenu = (subject: string) => startQuiz(subject);

  // Quiz menu (every class): a row of tools, then the subjects in two columns (an odd last one spans
  // the row). No scrolling: the tiles take their height from the space the screen has, and on a short
  // screen they turn compact (emoji beside the name).
  const renderMenu = () => {
    const cls = className || "Class 10";
    const go = (route: string) => (navigation as any).navigate(route, { className: cls });
    const tools = [
      { key: "progress", emoji: "📊", label: "My Progress", style: styles.toolProgress, color: "#FFD54F", route: "Progress" },
      ...(MISTAKE_CLASSES.includes(cls)
        ? [
            { key: "mistakes", emoji: "📕", label: "My Mistakes", style: styles.toolMistakes, color: "#FF8A80", route: "Mistakes" },
            { key: "exam", emoji: "⏱️", label: "Exam Mode", style: styles.toolExam, color: "#B39DFF", route: "Exam" },
          ]
        : []),
      // 🔊 Quiz voice ON/OFF (set it here before starting; also on every question screen)
      {
        key: "voice",
        emoji: voiceOn ? "🔊" : "🔇",
        label: voiceOn ? "Voice On" : "Voice Off",
        style: voiceOn ? styles.toolVoiceOn : styles.toolVoice,
        color: voiceOn ? "#00E5FF" : "#CBD5E1",
        route: "",
      },
    ];
    // landscape: a slim tools row and subjects three to a row, so the menu fits the short screen; if it
    // still does not, it scrolls (never spreads over the Back / Home bar)
    const toolsH = land ? TOOLS_H_LAND : TOOLS_H;
    const menuGap = land ? GRID_GAP : MENU_GAP;
    // landscape columns: 3 (Class 7–10, five subjects) or 4 (Class 11–12, seven), so it is two rows
    const cols = land ? (menuSubjects.length > 6 ? 4 : 3) : 2;
    const rows = Math.ceil(menuSubjects.length / cols);
    // menuH includes the menu's own top and bottom padding
    const free = menuH - 2 * MENU_PAD - toolsH - menuGap - (rows - 1) * GRID_GAP;
    const tileH = Math.max(44, Math.min(TILE_MAX, Math.floor(free / Math.max(rows, 1))));
    const compact = tileH < TILE_COMPACT;
    return (
      <View style={styles.menuFill} onLayout={(e) => setMenuH(e.nativeEvent.layout.height)}>
        {menuH > 0 && (
          <ScrollView
            style={styles.menuScroll}
            contentContainerStyle={[styles.menuInner, { gap: menuGap }]}
            showsVerticalScrollIndicator={false}
            bounces={false}
          >
            <View style={[styles.toolRow, { height: toolsH }]}>
              {tools.map((t) => (
                <Pressable
                  key={t.key}
                  testID={`button-quiz-${t.key}`}
                  style={({ pressed }) => [styles.toolTile, land && styles.toolTileLand, t.style, pressed && { transform: [{ scale: 0.96 }] }]}
                  onPress={() => (t.key === "voice" ? setQuizVoice(!voiceOn) : go(t.route))}
                  accessibilityRole="button"
                  accessibilityLabel={t.key === "mistakes" && mistakeTotal > 0 ? `${t.label}, ${mistakeTotal}` : t.label}
                >
                  <ThemedText style={styles.toolEmoji}>{t.emoji}</ThemedText>
                  <ThemedText style={[styles.toolText, { color: t.color }]} numberOfLines={1} adjustsFontSizeToFit>
                    {t.label}
                  </ThemedText>
                  {t.key === "mistakes" && mistakeTotal > 0 && (
                    <View style={styles.toolBadge}>
                      <ThemedText style={styles.toolBadgeText}>{mistakeTotal > 99 ? "99+" : mistakeTotal}</ThemedText>
                    </View>
                  )}
                </Pressable>
              ))}
            </View>

            <View style={[styles.subjectGrid, land && styles.subjectGridLand]}>
              {menuSubjects.map((m, i) => {
                const full = !land && i === menuSubjects.length - 1 && menuSubjects.length % 2 === 1;
                // a compact half-width tile on a very narrow phone has no room for "Mathematics"
                const label = compact && !full && m.subject === "Mathematics" ? "Maths" : senior ? m.label : m.subject;
                return (
                  <Pressable
                    key={m.subject}
                    testID={`button-quiz-${m.subject}`}
                    style={({ pressed }) => [
                      styles.subjectButton,
                      styles.gridTile,
                      land && (cols === 4 ? styles.gridTileLand4 : styles.gridTileLand),
                      full && styles.gridTileFull,
                      pressed && { transform: [{ scale: 0.97 }] },
                    ]}
                    onPress={() => openQuizMenu(m.subject)}
                  >
                    <LinearGradient
                      colors={SUBJECT_THEME[m.subject].colors as any}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={[styles.gridButton, { height: tileH }, (full || compact || land) && styles.gridButtonRow]}
                    >
                      <ThemedText style={compact ? styles.gridEmojiSmall : styles.gridEmoji}>
                        {SUBJECT_THEME[m.subject].emoji}
                      </ThemedText>
                      <ThemedText
                        style={[styles.gridText, compact && !full && styles.gridTextSmall]}
                        numberOfLines={1}
                        adjustsFontSizeToFit
                      >
                        {label}
                      </ThemedText>
                    </LinearGradient>
                  </Pressable>
                );
              })}
            </View>
          </ScrollView>
        )}
      </View>
    );
  };

  const renderActiveQuiz = () => {
    const question = questions[currentQuestionIndex];
    if (!question) return null;
    const theme = SUBJECT_THEME[dailySubject || quizSubject] || SUBJECT_THEME.Mathematics;
    const correctLetter = (question.correctAnswer || "").trim().toUpperCase();
    const correctIdx = correctLetter.charCodeAt(0) - 65;
    const opts = stripOptionLabels(question.options);
    const lastAnswerCorrect = showAnswer && selectedIndex === correctIdx;
    const isLast = currentQuestionIndex === questions.length - 1;
    // maths as in a notebook: powers raised (x², e^(∫ P dx) → e with a raised ∫ P dx), never "^"
    const mathPlain = (s: string) => {
      if (isUrdu) return { text: plainText(s), html: false };
      const r = supToRaised(caretToSup(s));
      return r.html ? r : { text: plainText(r.text), html: false };
    };
    const ex = question.explanation ? mathPlain(question.explanation) : { text: "", html: false };
    const explanation = ex.text;
    const letterOf = (i: number) => (isUrdu ? URDU_LETTERS[i] || "" : String.fromCharCode(65 + i));
    const ct =
      correctIdx >= 0 && correctIdx < question.options.length ? mathPlain(opts[correctIdx]) : { text: "", html: false };
    const correctText = ct.text ? `${letterOf(correctIdx)}${isUrdu ? ")" : "."} ${ct.text}` : "";
    // a power that has no raised characters (e.g. ∫) is shown as HTML instead of plain text
    const feedbackHtml = ex.html || ct.html;
    const middleScrolls = midContentH > midBoxH + 1;
    // NEW DESIGN trial: Next follows straight after the options. The question area fills the room (as in
    // the old design) until its content is measured; then it gets an explicit height: its content, or
    // what is left above the bottom panel. Never a shrinkable height, which Android can lay out at 0.
    const midFixed =
      nd && midContentH > 0 && areaH > 0
        ? Math.max(80, Math.min(midContentH, areaH - (showAnswer ? bottomH : 0)))
        : undefined;
    const num = (n: number) => (isUrdu ? toUrduDigits(n) : String(n));

    // feedback line: verdict + the chapter's explanation (or the correct answer when there is none)
    const verdict = lastAnswerCorrect
      ? isUrdu
        ? `✅ درست! ${praise} `
        : `✅ Correct! ${praise} `
      : isUrdu
        ? "❌ غلط! "
        : "❌ Not quite! ";
    const detail = explanation
      ? lastAnswerCorrect
        ? explanation
        : `${isUrdu ? "صحیح جواب" : "Answer"}: ${correctText}${isUrdu ? "۔ " : ". "}${explanation}`
      : lastAnswerCorrect
        ? isUrdu
          ? "یوں ہی آگے بڑھیے! 🚀"
          : "Keep going! 🚀"
        : `${isUrdu ? "صحیح جواب" : "Answer"}: ${correctText}`;

    return (
      // Fixed, non-scrolling screen: top bar + progress stay put, the bottom panel's height is reserved,
      // and only the question/options area can scroll — and only if a question is too long to fit.
      <View
        style={[styles.quizScreen, nd && !land && ndQuizRoom]}
        key={currentQuestionIndex}
      >
        {/* Top bar: question count, stars earned, quit */}
        <View style={[styles.quizHeader, isUrdu && styles.rowReverse]}>
          <View style={[styles.chip, { borderColor: theme.colors[0] }]}>
            <ThemedText style={[styles.chipText, isUrdu && styles.urChip]}>
              {isUrdu
                ? `${theme.emoji} سوال ${num(currentQuestionIndex + 1)} / ${num(questions.length)}`
                : `${theme.emoji} Question ${currentQuestionIndex + 1} of ${questions.length}`}
            </ThemedText>
          </View>
          <View style={[styles.headerRight, isUrdu && styles.rowReverse]}>
            {!isMathsQ && <QuizVoiceButton onTurnOn={readQuestion} />}
            <View style={[styles.chip, styles.starChip]}>
              <ThemedText style={styles.chipText}>⭐ {num(score)}</ThemedText>
            </View>
            <Pressable onPress={handleQuitQuiz} style={styles.quitButton} hitSlop={8}>
              <Feather
                name="x-circle"
                size={24}
                color={ndText(JiguuColors.textSecondary)}
              />
            </Pressable>
          </View>
        </View>

        {/* Progress: one segment per question — green right, red wrong, subject colour now */}
        <View style={[styles.progressRow, isUrdu && styles.rowReverse]}>
          {questions.map((_, i) => {
            const done = i < answers.length;
            const bg = done
              ? answers[i]
                ? QUIZ_GREEN
                : QUIZ_RED
              : i === currentQuestionIndex
                ? theme.colors[0]
                : ndBg("rgba(255,255,255,0.12)");
            return <View key={i} style={[styles.progressSeg, { backgroundColor: bg }]} />;
          })}
        </View>

        {/* Question + options, then the bottom panel */}
        <View
          style={styles.quizArea}
          onLayout={nd ? (e) => setAreaH(e.nativeEvent.layout.height) : undefined}
        >
          <View
            style={midFixed !== undefined ? { height: midFixed } : styles.quizMiddle}
            onLayout={(e) => setMidBoxH(e.nativeEvent.layout.height)}
          >
            <ScrollView
              ref={midScrollRef}
              scrollEnabled={middleScrolls}
              showsVerticalScrollIndicator={middleScrolls}
              onContentSizeChange={(_, h) => setMidContentH(h)}
              bounces={false}
              overScrollMode="never"
            >
              <LinearGradient
                colors={theme.colors as any}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.questionFrame}
              >
                <View style={styles.questionCard}>
                  {isUrdu ? (
                    <ThemedText style={styles.urQuestion}>{edgeSafe(plainText(question.question))}</ThemedText>
                  ) : (
                    <ParsedText style={styles.questionText}>{caretToSup(withBreaks(question.question))}</ParsedText>
                  )}
                </View>
              </LinearGradient>

              {/* Options: letter badge + text; after answering, green = correct, red = the wrong pick */}
              <View style={[styles.optionsContainer, land && styles.optionsGrid, land && isUrdu && styles.rowReverse]}>
                {question.options.map((option, index) => {
                  const isSelected = selectedIndex === index;
                  const isCorrect = index === correctIdx;
                  const state = !showAnswer
                    ? "idle"
                    : isCorrect
                      ? "correct"
                      : isSelected
                        ? "wrong"
                        : "dim";
                  const badgeColor =
                    state === "correct" ? QUIZ_GREEN : state === "wrong" ? QUIZ_RED : (nd ? ND_LETTER_COLORS : LETTER_COLORS)[index % 4];

                  return (
                    <Pressable
                      key={index}
                      style={({ pressed }) => [
                        styles.optionButton,
                        land && styles.optionHalf,
                        isUrdu && styles.rowReverse,
                        state === "correct" && styles.optionCorrect,
                        state === "wrong" && styles.optionWrong,
                        state === "dim" && styles.optionDim,
                        pressed && !showAnswer && styles.optionPressed,
                      ]}
                      onPress={() => handleOptionSelect(index)}
                      disabled={showAnswer}
                    >
                      <View style={[styles.letterBadge, isUrdu && styles.letterBadgeRtl, { backgroundColor: badgeColor }]}>
                        {state === "correct" ? (
                          <Feather name="check" size={15} color="#FFF" />
                        ) : state === "wrong" ? (
                          <Feather name="x" size={15} color="#FFF" />
                        ) : (
                          <ThemedText style={[styles.letterText, isUrdu && styles.urLetter]}>{letterOf(index)}</ThemedText>
                        )}
                      </View>
                      <View style={styles.optionTextWrap}>
                        {isUrdu ? (
                          <ThemedText style={styles.urOption}>{edgeSafe(plainText(opts[index]))}</ThemedText>
                        ) : (
                          <ParsedText
                            style={styles.optionText}
                            tagsStyles={{
                              div: { margin: 0, padding: 0, color: ndText(JiguuColors.textPrimary) },
                              span: { margin: 0, padding: 0, color: ndText(JiguuColors.textPrimary) },
                            }}
                          >
                            {caretToSup(opts[index])}
                          </ParsedText>
                        )}
                      </View>
                    </Pressable>
                  );
                })}
              </View>

              {/* Mistake practice: two ticks fill as this question is answered right; twice in a row clears it */}
              {practice && (() => {
                const before = (question as PracticeQuestion).right || 0;
                const now = !showAnswer ? before : lastAnswerCorrect ? before + 1 : 0;
                const cleared = now >= RIGHT_TO_CLEAR;
                return (
                  <View style={styles.clearRow}>
                    {Array.from({ length: RIGHT_TO_CLEAR }, (_, i) => (
                      <Feather key={i} name={i < now ? "check-circle" : "circle"} size={17} color={PINK} />
                    ))}
                    <ThemedText style={styles.clearText}>
                      {cleared
                        ? "Cleared! It leaves your Mistake Book."
                        : showAnswer && !lastAnswerCorrect && before > 0
                          ? "Count starts again. Get it right 2 times in a row."
                          : `Get it right ${RIGHT_TO_CLEAR} times to clear it (${now}/${RIGHT_TO_CLEAR})`}
                    </ThemedText>
                  </View>
                );
              })()}
            </ScrollView>
          </View>

          {/* Bottom panel: appears only after an answer (feedback + Next). It takes room from the bottom of the
              question area, which scrolls internally only if it no longer fits — the page itself never scrolls. */}
          {showAnswer && (
            <View
              style={[styles.bottomPanel, land && styles.bottomPanelLand, land && isUrdu && styles.rowReverse]}
              onLayout={nd ? (e) => setBottomH(e.nativeEvent.layout.height) : undefined}
            >
                <View style={[styles.feedbackCard, land && styles.feedbackLand, lastAnswerCorrect ? styles.feedbackGood : styles.feedbackBad]}>
                  {feedbackHtml ? (
                    <>
                      <ThemedText style={[styles.feedbackTitle, { color: ndText(lastAnswerCorrect ? QUIZ_GREEN : QUIZ_RED) }]}>
                        {verdict}
                      </ThemedText>
                      <ParsedText
                        style={styles.feedbackText}
                        tagsStyles={{ body: { fontSize: 14, lineHeight: 20, color: ndText(JiguuColors.textPrimary) } }}
                      >
                        {detail}
                      </ParsedText>
                    </>
                  ) : (
                  <ThemedText
                    style={[styles.feedbackText, isUrdu && styles.urFeedback]}
                    numberOfLines={isUrdu ? 2 : explanationQuiz ? 3 : 2}
                  >
                    <ThemedText
                      style={[
                        styles.feedbackTitle,
                        isUrdu && styles.urFeedbackTitle,
                        { color: ndText(lastAnswerCorrect ? QUIZ_GREEN : QUIZ_RED) },
                      ]}
                    >
                      {verdict}
                    </ThemedText>
                    {detail}
                  </ThemedText>
                  )}
                </View>
                <Pressable
                  style={({ pressed }) => [styles.nextWrap, land && styles.nextWrapLand, pressed && { opacity: 0.85 }]}
                  onPress={handleNext}
                >
                  <LinearGradient
                    colors={(nd ? ND_ACCENT : theme.colors) as any}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={[styles.nextButton, isUrdu && styles.nextButtonUr]}
                  >
                    <ThemedText style={[styles.nextText, isUrdu && styles.urNext]} numberOfLines={1}>
                      {isLast
                        ? isUrdu
                          ? "نتیجہ دیکھیں 🏁"
                          : "See Result 🏁"
                        : isUrdu
                          ? "اگلا سوال"
                          : "Next Question"}
                    </ThemedText>
                    {!isLast && <Feather name={isUrdu ? "arrow-left" : "arrow-right"} size={20} color="#FFF" />}
                  </LinearGradient>
                </Pressable>
            </View>
          )}
        </View>
      </View>
    );
  };

  const resetQuiz = () => {
    stopQuizVoice();
    if (direct) {
      navigation.goBack();
      return;
    }
    setViewState("menu");
    setScore(0);
    setCurrentQuestionIndex(0);
    setQuestions([]);
    setAnswers([]);
    setSelectedIndex(null);
    setShowAnswer(false);
  };

  const renderResult = () => {
    const total = questions.length || 1;
    const percentage = Math.round((score / total) * 100);
    const wrong = questions.length - score;
    const theme = daily
      ? { colors: ["#FFB300", "#FF6D00", "#FF1744"], emoji: "🔥" }
      : practice
        ? { colors: ["#FF5252", "#D32F2F", "#8E0000"], emoji: "📕" }
        : SUBJECT_THEME[quizSubject] || SUBJECT_THEME.Mathematics;
    const perfect = percentage === 100 && questions.length > 0;
    const tier = tierFor(percentage);
    const words = isUrdu ? { title: tier.urTitle, message: tier.urMessage } : tier;
    const num = (n: number) => (isUrdu ? toUrduDigits(n) : String(n));
    const pct = isUrdu ? `${toUrduDigits(percentage)}٪` : `${percentage}%`;
    const fmtPct = (n: number) => (isUrdu ? `${toUrduDigits(n)}٪` : `${n}%`);
    // frame: the level's two colours (100%: shining gold)
    const frame = perfect ? ["#FFF59D", "#FFD700", "#FF8F00"] : [tier.color, tier.color2];

    return (
      <Modal transparent visible={viewState === "result"} animationType="fade" onRequestClose={resetQuiz}>
        <View style={styles.modalOverlay}>
          {/* scrolls only where the card is taller than the screen (small phones) */}
          <ScrollView style={styles.resultScroll} contentContainerStyle={styles.resultScrollContent} bounces={false}>
          <PopIn style={[styles.resultGlow, { shadowColor: tier.color }]}>
          <LinearGradient
            colors={frame as any}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={[styles.resultFrame, perfect && styles.resultFramePerfect]}
          >
            <View style={styles.resultPopup}>
              {/* soft colour halo behind the badge */}
              <View pointerEvents="none" style={[styles.resultHalo, { backgroundColor: tier.color + "1F" }]} />
              {perfect && (
                <View style={styles.perfectBanner}>
                  <ThemedText style={[styles.perfectBannerText, isUrdu && styles.urPerfectBanner]}>
                    {isUrdu ? "🎊 مبارک ہو! 🎊" : "🎊 Congratulations! 🎊"}
                  </ThemedText>
                </View>
              )}
              <ThemedText style={styles.resultConfetti}>{tier.confetti}</ThemedText>
              <Pulse strong={perfect}>
                <View
                  style={[
                    styles.resultEmojiBadge,
                    perfect && styles.resultEmojiBadgePerfect,
                    { borderColor: tier.color, backgroundColor: tier.color + "2E", shadowColor: tier.color },
                  ]}
                >
                  <ThemedText style={[styles.resultEmoji, perfect && styles.resultEmojiPerfect]}>{tier.emoji}</ThemedText>
                </View>
              </Pulse>
              <ThemedText
                style={[
                  styles.resultTitle,
                  perfect && styles.resultTitlePerfect,
                  isUrdu && styles.urResultTitle,
                  { color: tier.color, textShadowColor: tier.color + "88" },
                ]}
              >
                {words.title}
              </ThemedText>
              <StarRow count={tier.stars} color={tier.color} />
              <ThemedText style={[styles.resultMessage, isUrdu && styles.urResultMessage]}>{words.message}</ThemedText>

              {/* Score ring: the percentage counts up */}
              <View style={[styles.scoreRing, { borderColor: tier.color, shadowColor: tier.color }]}>
                <View style={[styles.scoreRingInner, { borderColor: tier.color + "40" }]}>
                  <CountUp value={percentage} format={fmtPct} style={styles.scoreRingPct} />
                  <ThemedText style={styles.scoreRingSub}>
                    {num(score)} / {num(questions.length)}
                  </ThemedText>
                </View>
              </View>

              {daily && dailyResult && (
                <ThemedText style={styles.bestLine}>
                  {dailyResult.counted
                    ? `🔥 ${dailyResult.streak}-day streak! Come back tomorrow.`
                    : "Today's challenge was already counted. This try was practice."}
                </ThemedText>
              )}
              {!practice && mistakesAdded > 0 && (
                <ThemedText style={styles.bestLine}>
                  {`📕 ${mistakesAdded} ${mistakesAdded === 1 ? "question" : "questions"} added to your Mistake Book`}
                </ThemedText>
              )}
              {practice && mistakesCleared !== null && (
                <ThemedText style={styles.bestLine}>
                  {mistakesCleared > 0
                    ? `✅ ${mistakesCleared} cleared from your Mistake Book`
                    : score > 0
                      ? `👍 ${score} right! Get ${score === 1 ? "it" : "them"} right once more to clear ${score === 1 ? "it" : "them"} from your Mistake Book.`
                      : "Answer a question right twice to clear it from your Mistake Book."}
                </ThemedText>
              )}
              {bestInfo && (
                <ThemedText style={[styles.bestLine, isUrdu && styles.urBestLine]}>
                  {bestInfo.isNew
                    ? isUrdu
                      ? "🆕 نیا ریکارڈ!"
                      : "🆕 New personal best!"
                    : isUrdu
                      ? `🏅 آپ کا بہترین: ${num(bestInfo.best)} / ${num(questions.length)}`
                      : `🏅 Your best in ${quizSubject}: ${bestInfo.best}/${questions.length}`}
                </ThemedText>
              )}

              {/* Stats (right to left for Urdu) */}
              <View style={[styles.statsRow, isUrdu && styles.rowReverse]}>
                <View style={styles.statBox}>
                  <ThemedText style={[styles.statValue, { color: QUIZ_GREEN }]}>✓ {num(score)}</ThemedText>
                  <ThemedText style={[styles.statLabel, isUrdu && styles.urStatLabel]}>
                    {isUrdu ? "درست" : "Correct"}
                  </ThemedText>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statBox}>
                  <ThemedText style={[styles.statValue, { color: QUIZ_RED }]}>✗ {num(wrong)}</ThemedText>
                  <ThemedText style={[styles.statLabel, isUrdu && styles.urStatLabel]}>
                    {isUrdu ? "غلط" : "Wrong"}
                  </ThemedText>
                </View>
                <View style={styles.statDivider} />
                <View style={styles.statBox}>
                  <ThemedText style={[styles.statValue, { color: tier.color }]}>{pct}</ThemedText>
                  <ThemedText style={[styles.statLabel, isUrdu && styles.urStatLabel]}>
                    {isUrdu ? "درستی" : "Accuracy"}
                  </ThemedText>
                </View>
              </View>

              {practice ? (
                <>
                  <Pressable
                    style={({ pressed }) => [styles.resultPrimaryWrap, pressed && { opacity: 0.85 }]}
                    onPress={loadPractice}
                  >
                    <LinearGradient
                      colors={(nd ? ND_ACCENT : theme.colors) as any}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={styles.resultPrimary}
                    >
                      <Feather name="refresh-cw" size={18} color="#FFF" />
                      <ThemedText style={styles.resultPrimaryText} numberOfLines={1}>
                        Practice Again
                      </ThemedText>
                    </LinearGradient>
                  </Pressable>
                  <Pressable
                    style={({ pressed }) => [styles.resultSecondary, nd && ndSecondary, pressed && { opacity: 0.8 }]}
                    onPress={resetQuiz}
                  >
                    <ThemedText style={[styles.resultSecondaryText, nd && { color: ND_ACCENT[1] }]} numberOfLines={1}>
                      Back to Mistake Book
                    </ThemedText>
                  </Pressable>
                </>
              ) : daily ? (
                <Pressable
                  style={({ pressed }) => [styles.resultPrimaryWrap, pressed && { opacity: 0.85 }]}
                  onPress={resetQuiz}
                >
                  <LinearGradient
                    colors={(nd ? ND_ACCENT : theme.colors) as any}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={styles.resultPrimary}
                  >
                    <Feather name="check" size={18} color="#FFF" />
                    <ThemedText style={styles.resultPrimaryText} numberOfLines={1}>
                      Done
                    </ThemedText>
                  </LinearGradient>
                </Pressable>
              ) : (
              <>
              <Pressable
                style={({ pressed }) => [styles.resultPrimaryWrap, pressed && { opacity: 0.85 }]}
                onPress={() => startQuiz(quizSubject)}
              >
                <LinearGradient
                  colors={(nd ? ND_ACCENT : theme.colors) as any}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={[styles.resultPrimary, isUrdu && styles.resultPrimaryUr]}
                >
                  <Feather name="refresh-cw" size={18} color="#FFF" />
                  <ThemedText style={[styles.resultPrimaryText, isUrdu && styles.urButtonText]} numberOfLines={1}>
                    {isUrdu ? "دوبارہ کھیلیں" : "Play Again"}
                  </ThemedText>
                </LinearGradient>
              </Pressable>
              <Pressable
                style={({ pressed }) => [styles.resultSecondary, nd && ndSecondary, pressed && { opacity: 0.8 }]}
                onPress={resetQuiz}
              >
                <ThemedText style={[styles.resultSecondaryText, isUrdu && styles.urButtonText, nd && { color: ND_ACCENT[1] }]} numberOfLines={1}>
                  {isUrdu ? "دوسرا مضمون منتخب کیجیے" : "Choose Another Subject"}
                </ThemedText>
              </Pressable>
              </>
              )}
            </View>
          </LinearGradient>
          </PopIn>
          </ScrollView>
          {perfect && <ConfettiRain />}
        </View>
      </Modal>
    );
  };

  // Daily Challenge opens from the first screen: Home goes back there
  const homeRoute = daily ? "ClassSelector" : getHomeRoute(className);

  // During a quiz, Back and Home ask first (same prompt as the Quit button) so answers are not lost by accident
  const confirmLeave =
    viewState === "active"
      ? (proceed: () => void) =>
          Alert.alert("Quit Quiz", "Are you sure you want to quit? Your progress will be lost.", [
            { text: "Cancel", style: "cancel" },
            { text: "Quit", style: "destructive", onPress: proceed },
          ])
      : undefined;

  return (
    <ScreenWrapper
      showBackButton
      homeRoute={homeRoute}
      confirmLeave={confirmLeave}
      focusLandscape={viewState === "active"}
    >
      {viewState === "active" ? (
        renderActiveQuiz()
      ) : viewState === "menu" && !direct ? (
        renderMenu()
      ) : (
      <ScrollView
        contentContainerStyle={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {viewState === "menu" && direct && (
          <View style={{ flex: 1, alignItems: "center", justifyContent: "center", paddingVertical: 80 }}>
            <ActivityIndicator size="large" color="#FF6D00" />
          </View>
        )}
      </ScrollView>
      )}
      {viewState === "result" && renderResult()}
    </ScreenWrapper>
  );
}

const darkStyles = StyleSheet.create({
  scrollView: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    flexGrow: 1,
  },
  // Quiz menu: fills the space between header and footer, content centred, no scrolling
  menuFill: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
    paddingVertical: MENU_PAD,
  },
  menuScroll: {
    flex: 1,
  },
  menuInner: {
    flexGrow: 1,
    justifyContent: "center",
    gap: MENU_GAP,
  },
  subjectGridLand: {
    columnGap: GRID_GAP,
  },
  // three to a row; a shorter last row stretches to the full width
  gridTileLand: {
    width: undefined,
    flexBasis: "30%",
    flexGrow: 1,
  },
  gridTileLand4: {
    width: undefined,
    flexBasis: "22%",
    flexGrow: 1,
  },
  toolTileLand: {
    flexDirection: "row",
    gap: 6,
  },
  subjectGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    rowGap: GRID_GAP,
  },
  gridTile: {
    width: "48%",
  },
  gridTileFull: {
    width: "100%",
  },
  // height comes from the space the screen has (see renderMenu)
  gridButton: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: Spacing.sm,
    gap: 2,
  },
  // full-width last tile, or every tile on a short screen: emoji beside the name
  gridButtonRow: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  gridEmoji: {
    fontSize: 22,
    lineHeight: 30,
  },
  gridTextSmall: {
    fontSize: 14.5,
    letterSpacing: 0,
  },
  gridEmojiSmall: {
    fontSize: 18,
    lineHeight: 24,
  },
  gridText: {
    ...Typography.button,
    fontSize: 17,
    lineHeight: 22,
    letterSpacing: 0.3,
    color: "#FFF",
  },
  subjectButton: {
    width: "100%",
    borderRadius: BorderRadius.lg,
    overflow: "hidden",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  // Active quiz — one fixed, non-scrolling screen: top bar, progress, question/options, reserved bottom panel
  quizScreen: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.xs,
    paddingBottom: Spacing.sm,
  },
  quizMiddle: {
    flex: 1,
    minHeight: 0,
  },
  // question area + bottom panel: the old design's layout (fills the room below the progress bar)
  quizArea: {
    flex: 1,
    minHeight: 0,
  },
  bottomPanel: {
    gap: 8,
    paddingTop: Spacing.sm,
  },
  bottomPanelLand: {
    flexDirection: "row",
    alignItems: "center",
  },
  feedbackLand: {
    flex: 1,
  },
  nextWrapLand: {
    width: 220,
  },
  quizHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: Spacing.sm,
  },
  headerRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  chip: {
    borderWidth: 1.5,
    borderRadius: BorderRadius.full,
    paddingHorizontal: 12,
    paddingVertical: 5,
    backgroundColor: "rgba(255,255,255,0.06)",
  },
  starChip: {
    borderColor: "#FFD54F",
    backgroundColor: "rgba(255, 213, 79, 0.12)",
  },
  chipText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontFamily: "NotoSans_700Bold",
  },
  quitButton: {
    padding: 4,
  },
  progressRow: {
    flexDirection: "row",
    gap: 4,
    marginBottom: Spacing.md,
  },
  progressSeg: {
    flex: 1,
    height: 7,
    borderRadius: 4,
  },
  questionFrame: {
    borderRadius: BorderRadius.lg + 2,
    padding: 2,
    marginBottom: Spacing.md,
  },
  questionCard: {
    backgroundColor: "#111A2E",
    borderRadius: BorderRadius.lg,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
  },
  questionText: {
    ...Typography.h4,
    color: "#FFFFFF",
    fontSize: 17,
    lineHeight: 25,
    fontFamily: "NotoSans_600SemiBold",
  },
  optionsContainer: {
    gap: 8,
  },
  clearRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    marginTop: 12,
  },
  clearText: {
    color: PINK,
    fontSize: 13.5,
    fontFamily: "NotoSans_700Bold",
    marginLeft: 2,
  },
  optionsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  // two per row; with an odd count the last one takes the whole row
  optionHalf: {
    flexGrow: 1,
    flexBasis: "45%",
  },
  optionButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.06)",
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.14)",
    borderRadius: BorderRadius.md,
    paddingVertical: 9,
    paddingHorizontal: 12,
  },
  optionPressed: {
    transform: [{ scale: 0.98 }],
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  optionCorrect: {
    backgroundColor: "rgba(34, 197, 94, 0.18)",
    borderColor: "#22C55E",
  },
  optionWrong: {
    backgroundColor: "rgba(239, 68, 68, 0.18)",
    borderColor: "#EF4444",
  },
  optionDim: {
    opacity: 0.5,
  },
  letterBadge: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  letterText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontFamily: "NotoSans_700Bold",
  },
  optionTextWrap: {
    flex: 1,
  },
  optionText: {
    ...Typography.body,
    color: JiguuColors.textPrimary,
    fontSize: 15.5,
    lineHeight: 21,
    fontFamily: "NotoSans_400Regular",
  },
  feedbackCard: {
    borderRadius: BorderRadius.md,
    borderWidth: 1.5,
    paddingVertical: 7,
    paddingHorizontal: 12,
  },
  feedbackGood: {
    backgroundColor: "rgba(34, 197, 94, 0.12)",
    borderColor: "#22C55E",
  },
  feedbackBad: {
    backgroundColor: "rgba(239, 68, 68, 0.12)",
    borderColor: "#EF4444",
  },
  feedbackTitle: {
    fontSize: 14.5,
    fontFamily: "NotoSans_700Bold",
  },
  feedbackText: {
    color: "#FFFFFF",
    fontSize: 14.5,
    lineHeight: 20,
    fontFamily: "NotoSans_400Regular",
  },
  nextWrap: {
    borderRadius: BorderRadius.md,
    overflow: "hidden",
  },
  nextButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    height: 46,
  },
  nextText: {
    color: "#FFFFFF",
    fontSize: 17,
    fontFamily: "NotoSans_700Bold",
  },
  // Urdu quiz (right to left, Nastaliq): each label keeps room for tall strokes (ک / ل)
  rowReverse: { flexDirection: "row-reverse" },
  letterBadgeRtl: { marginRight: 0, marginLeft: 12 },
  urChip: { fontFamily: URDU_FONT, writingDirection: "rtl", ...urduTextBox(13, 26, 1.3, 0.5) },
  urLetter: { fontFamily: URDU_FONT_BOLD, fontSize: 12, lineHeight: 28, includeFontPadding: false, textAlign: "center" },
  urQuestion: {
    fontFamily: URDU_FONT_BOLD,
    color: "#FFFFFF",
    textAlign: "right",
    writingDirection: "rtl",
    ...urduTextBox(17, 38),
  },
  urOption: {
    fontFamily: URDU_FONT,
    color: JiguuColors.textPrimary,
    textAlign: "right",
    writingDirection: "rtl",
    ...urduTextBox(15, 33),
  },
  urFeedback: {
    fontFamily: URDU_FONT,
    writingDirection: "rtl",
    textAlign: "right",
    ...urduTextBox(14, 30, 2.3, 0.55),
  },
  urFeedbackTitle: { fontFamily: URDU_FONT_BOLD },
  nextButtonUr: { height: 52, flexDirection: "row-reverse" },
  urNext: { fontFamily: URDU_FONT_BOLD, writingDirection: "rtl", ...urduTextBox(16, 32, 2.3, 0.55) },
  urResultTitle: { fontFamily: URDU_FONT_BOLD, writingDirection: "rtl", ...urduTextBox(20, 42) },
  urResultMessage: { fontFamily: URDU_FONT, writingDirection: "rtl", ...urduTextBox(14, 30, 2.3, 0.55) },
  urStatLabel: { fontFamily: URDU_FONT, writingDirection: "rtl", ...urduTextBox(13, 28, 1.5, 0.5) },
  resultPrimaryUr: { paddingVertical: 0, height: 54, flexDirection: "row-reverse" },
  urButtonText: { fontFamily: URDU_FONT_BOLD, writingDirection: "rtl", ...urduTextBox(15, 32) },
  // Quiz menu tools row: My Progress · My Mistakes · Exam Mode
  toolRow: {
    flexDirection: "row",
    gap: Spacing.sm,
    height: TOOLS_H,
  },
  toolTile: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 2,
    paddingHorizontal: 4,
    borderRadius: BorderRadius.lg,
    borderWidth: 1.5,
  },
  toolProgress: { borderColor: "#FFD54F", backgroundColor: "rgba(255, 213, 79, 0.10)" },
  toolMistakes: { borderColor: "#FF6B6B", backgroundColor: "rgba(255, 107, 107, 0.10)" },
  toolExam: { borderColor: "#7C4DFF", backgroundColor: "rgba(124, 77, 255, 0.12)" },
  toolVoice: { borderColor: "rgba(203, 213, 225, 0.5)", backgroundColor: "rgba(255, 255, 255, 0.05)" },
  toolVoiceOn: { borderColor: "#00E5FF", backgroundColor: "rgba(0, 229, 255, 0.14)" },
  toolEmoji: {
    fontSize: 19,
    lineHeight: 24,
  },
  toolText: {
    fontSize: 12.5,
    lineHeight: 16,
    fontFamily: "NotoSans_700Bold",
  },
  toolBadge: {
    position: "absolute",
    top: 5,
    right: 6,
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    paddingHorizontal: 5,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FF5252",
  },
  toolBadgeText: {
    color: "#FFF",
    fontSize: 11,
    lineHeight: 14,
    fontFamily: "NotoSans_700Bold",
  },
  bestLine: {
    color: "#FFD54F",
    fontSize: 14,
    fontFamily: "NotoSans_700Bold",
    textAlign: "center",
    marginTop: -Spacing.sm,
    marginBottom: Spacing.md,
  },
  urBestLine: { fontFamily: URDU_FONT_BOLD, writingDirection: "rtl", ...urduTextBox(14, 30, 1.5, 0.55) },
  // 100% celebration banner
  perfectBanner: {
    backgroundColor: "rgba(255, 215, 0, 0.16)",
    borderColor: "#FFD700",
    borderWidth: 1.5,
    borderRadius: BorderRadius.full,
    paddingHorizontal: 16,
    paddingVertical: 4,
    marginBottom: 6,
  },
  perfectBannerText: {
    color: "#FFD700",
    fontSize: 15,
    fontFamily: "NotoSans_700Bold",
    textAlign: "center",
  },
  urPerfectBanner: { fontFamily: URDU_FONT_BOLD, writingDirection: "rtl", ...urduTextBox(15, 32, 2.0, 0.55) },
  // Result card
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.8)",
  },
  resultScroll: { flex: 1 },
  resultScrollContent: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.lg,
  },
  // pop-in wrapper; on iOS it also casts a soft glow in the level's colour
  resultGlow: {
    width: "100%",
    maxWidth: 380,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.55,
    shadowRadius: 22,
  },
  resultFrame: {
    width: "100%",
    borderRadius: BorderRadius.xl + 2,
    padding: 2.5,
  },
  resultFramePerfect: { padding: 3.5 },
  resultPopup: {
    backgroundColor: "#0F172A",
    borderRadius: BorderRadius.xl,
    paddingVertical: Spacing.xl,
    paddingHorizontal: Spacing.lg,
    alignItems: "center",
    overflow: "hidden",
  },
  resultHalo: {
    position: "absolute",
    top: -150,
    alignSelf: "center",
    width: 340,
    height: 340,
    borderRadius: 170,
  },
  resultConfetti: {
    fontSize: 22,
    lineHeight: 30,
    marginBottom: 4,
  },
  resultEmojiBadge: {
    width: 84,
    height: 84,
    borderRadius: 42,
    borderWidth: 2.5,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.sm,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 14,
  },
  resultEmojiBadgePerfect: { width: 100, height: 100, borderRadius: 50, borderWidth: 3 },
  resultEmoji: {
    fontSize: 42,
    lineHeight: 52,
  },
  resultEmojiPerfect: { fontSize: 52, lineHeight: 64 },
  resultTitle: {
    fontSize: 23,
    lineHeight: 31,
    fontFamily: "NotoSans_700Bold",
    textAlign: "center",
    marginBottom: 6,
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 10,
  },
  resultTitlePerfect: { fontSize: 26, lineHeight: 34, letterSpacing: 1 },
  resultMessage: {
    fontFamily: "NotoSans_500Medium",
    color: "#CBD5E1",
    fontSize: 14.5,
    lineHeight: 21,
    textAlign: "center",
    marginBottom: Spacing.lg,
    paddingHorizontal: 4,
  },
  scoreRing: {
    width: 122,
    height: 122,
    borderRadius: 61,
    borderWidth: 6,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.md,
    backgroundColor: "rgba(255,255,255,0.04)",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.7,
    shadowRadius: 12,
  },
  scoreRingInner: {
    width: 98,
    height: 98,
    borderRadius: 49,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
  },
  scoreRingPct: {
    color: "#FFFFFF",
    fontSize: 28,
    lineHeight: 36,
    fontFamily: "NotoSans_700Bold",
  },
  scoreRingSub: {
    fontFamily: "NotoSans_500Medium",
    color: JiguuColors.textSecondary,
    fontSize: 13,
  },
  statsRow: {
    flexDirection: "row",
    width: "100%",
    backgroundColor: "rgba(0,0,0,0.3)",
    borderRadius: BorderRadius.md,
    paddingVertical: Spacing.sm,
    marginBottom: Spacing.lg,
    justifyContent: "space-around",
  },
  statBox: {
    alignItems: "center",
    flex: 1,
  },
  statDivider: {
    width: 1,
    backgroundColor: "rgba(255,255,255,0.1)",
  },
  statValue: {
    fontSize: 20,
    lineHeight: 28,
    fontFamily: "NotoSans_700Bold",
  },
  statLabel: {
    fontFamily: "NotoSans_500Medium",
    color: JiguuColors.textSecondary,
    fontSize: 12,
  },
  resultPrimaryWrap: {
    width: "100%",
    borderRadius: BorderRadius.md,
    overflow: "hidden",
    marginBottom: Spacing.sm,
  },
  resultPrimary: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 13,
  },
  resultPrimaryText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontFamily: "NotoSans_700Bold",
  },
  resultSecondary: {
    width: "100%",
    alignItems: "center",
    paddingVertical: 11,
    borderRadius: BorderRadius.md,
    backgroundColor: "rgba(255,255,255,0.08)",
  },
  resultSecondaryText: {
    color: JiguuColors.textSecondary,
    fontSize: 14.5,
    fontFamily: "NotoSans_700Bold",
  },
});

// NEW DESIGN trial: the light copy of the styles (made once, on first use)
let lightCopy: typeof darkStyles | null = null;
function quizLightStyles() {
  if (!lightCopy)
    lightCopy = lightStylesOf(darkStyles, [
      "gridText",
      "letterText",
      "nextText",
      "toolBadgeText",
      "resultPrimaryText",
    ]);
  return lightCopy;
}
