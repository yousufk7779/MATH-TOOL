import React, { memo, useState, useCallback, useEffect, useRef } from "react";
import {
  StyleSheet,
  View,
  ScrollView,
  Pressable,
  Alert,
  Modal,
  Animated,
  Easing,
  useWindowDimensions,
  ActivityIndicator,
} from "react-native";
import { useNavigation, useRoute, RouteProp, useFocusEffect } from "@react-navigation/native";
import Feather from "@expo/vector-icons/Feather";
import { LinearGradient } from "expo-linear-gradient";

import { ScreenWrapper } from "@/components/ScreenWrapper";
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
import { getTodaySet, finishToday, DailyQuestion } from "@/utils/daily-challenge";
import {
  addMistakes,
  getMistakes,
  practiceSet,
  recordPractice,
  PracticeQuestion,
  MISTAKE_CLASSES,
} from "@/utils/mistake-book";
import { SUBJECT_THEME, baseClass, isSeniorClass, quizSubjectsFor } from "@/utils/quizSubjects";
import { stripOptionLabels } from "@/utils/option-labels";
import { RootStackParamList } from "@/navigation/RootStackNavigator";
import { generateChapterQuiz, hasChapterQuiz, quizBooksFor } from "@/utils/languageQuiz";
import { URDU_FONT, URDU_FONT_BOLD, toUrduDigits, urduTextBox, useUrduFonts } from "@/utils/urduFont";

type QuizState = "menu" | "active" | "result";

// Quiz look & feel — all local: colours, Feather icons (bundled font) and emoji (the phone's own font). No network.
const QUIZ_GREEN = "#22C55E";
const QUIZ_RED = "#EF4444";
// A / B / C / D badge colours
const LETTER_COLORS = ["#F59E0B", "#14B8A6", "#8B5CF6", "#EC4899"];
// Quiz menu sizes: tools row, gaps, and the tallest a subject tile gets (below TILE_COMPACT it turns compact)
const TOOLS_H = 64;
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
// Urdu quiz: option letters, praise and result-card words (same tiers as RESULT_TIERS below)
const URDU_LETTERS = ["الف", "ب", "ج", "د"];
const URDU_PRAISE = ["شاباش!", "بہت خوب!", "زبردست!", "عمدہ!", "کمال کر دیا!"];
const URDU_TIER_TEXT = [
  { title: "سو فیصد! کمال!", message: "ہر جواب درست — بے مثال! آپ سچے چیمپئن ہیں! 🏆" },
  { title: "شاندار کارکردگی!", message: "بہت خوب! آپ نے یہ مضمون پوری مہارت سے سیکھ لیا ہے۔ ✨" },
  { title: "بہت عمدہ!", message: "آپ کی سمجھ مضبوط ہے۔ تھوڑی سی مشق اور، تو پورے نمبر آپ کے ہوں گے۔" },
  { title: "اچھی کوشش!", message: "آپ صحیح راستے پر ہیں۔ مشکل سوالوں کو دُہرا کر پھر کوشش کیجیے۔" },
  { title: "مشق جاری رکھیے!", message: "ہر کوشش آپ کو مضبوط بناتی ہے۔ سبق دوبارہ پڑھیے اور پھر کھیلیے۔" },
];
// Nastaliq ک / گ at the start of right-aligned text reaches past the box edge: no-break spaces give it room
const edgeSafe = (t: string) => (/^[کگ]/.test(t) ? "\u00A0\u00A0\u00A0\u00A0" + t : t);
const PRAISE = ["Great work!", "Well done!", "Excellent!", "Super!", "Brilliant!", "Nicely done!"];
// Result card: first tier whose `min` the percentage reaches
const RESULT_TIERS = [
  {
    min: 100,
    emoji: "🥳",
    title: "Perfect Score!",
    message: "Every answer right — flawless! You're a true champion! 🏆",
    color: "#FFD700",
    confetti: "🎉 🎊 🥳 🎊 🎉",
  },
  {
    min: 90,
    emoji: "🏆",
    title: "Quiz Champion!",
    message: "Outstanding! You really know this subject — keep shining!",
    color: "#FFD700",
    confetti: "🎉 🎊 ✨ 🎉",
  },
  {
    min: 70,
    emoji: "🌟",
    title: "Great Job!",
    message: "Strong work! A little more practice and you'll hit 100%.",
    color: "#00E5FF",
    confetti: "✨ 👏 ✨",
  },
  {
    min: 50,
    emoji: "👍",
    title: "Good Effort!",
    message: "You're on the right track. Revise the tricky ones and try again!",
    color: "#FFA726",
    confetti: "💪 📈",
  },
  {
    min: 0,
    emoji: "📚",
    title: "Keep Practising!",
    message: "Every try makes you stronger. Read the chapter again and have another go!",
    color: "#FF6B6B",
    confetti: "🌱 💡",
  },
];
// Feedback line is plain text: drop HTML tags and the common entities
const plainText = (s: string) =>
  s
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
// Assertion–Reason and Match-the-list questions keep their line breaks (the question is shown as HTML)
const withBreaks = (s: string) => (s || "").replace(/\n/g, "<br/>");

// 100% celebration: party-popper emoji falling over the result card once (~3–4 s). React Native Animated
// + the phone's emoji font only — fully offline, nothing loaded from anywhere.
const CONFETTI_PIECES = ["🎉", "🎊", "✨", "⭐", "🎈", "🥳"];
const ConfettiRain = memo(function ConfettiRain() {
  const { width, height } = useWindowDimensions();
  const pieces = useRef(
    Array.from({ length: 28 }, (_, i) => ({
      emoji: CONFETTI_PIECES[i % CONFETTI_PIECES.length],
      x: Math.random() * Math.max(width - 30, 1),
      size: 18 + Math.random() * 14,
      delay: Math.random() * 900,
      duration: 2400 + Math.random() * 1400,
      turns: (Math.random() < 0.5 ? -1 : 1) * (0.5 + Math.random()),
      fall: new Animated.Value(0),
    })),
  ).current;

  useEffect(() => {
    const anims = pieces.map((p) =>
      Animated.timing(p.fall, {
        toValue: 1,
        duration: p.duration,
        delay: p.delay,
        easing: Easing.in(Easing.quad),
        useNativeDriver: true,
      }),
    );
    Animated.parallel(anims).start();
    return () => anims.forEach((a) => a.stop());
  }, [pieces]);

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {pieces.map((p, i) => (
        <Animated.Text
          key={i}
          style={{
            position: "absolute",
            left: p.x,
            top: -40,
            fontSize: p.size,
            opacity: p.fall.interpolate({ inputRange: [0, 0.85, 1], outputRange: [1, 1, 0] }),
            transform: [
              { translateY: p.fall.interpolate({ inputRange: [0, 1], outputRange: [0, height + 60] }) },
              {
                rotate: p.fall.interpolate({
                  inputRange: [0, 1],
                  outputRange: ["0deg", `${Math.round(p.turns * 360)}deg`],
                }),
              },
            ],
          }}
        >
          {p.emoji}
        </Animated.Text>
      ))}
    </View>
  );
});

export default function QuizScreen() {
  const navigation = useNavigation();
  const route = useRoute<RouteProp<RootStackParamList, "Quiz">>();
  const className = route.params?.className;
  // English or Urdu quiz with books (Class 7): "all" = book picker, or a book's key = its chapter picker
  const quizBook = route.params?.quizBook;
  const bookSubject = route.params?.quizSubject || "English";
  const urduBooks = !!quizBook && bookSubject === "Urdu";
  // Daily Challenge (from the first screen): today's 10 mixed-subject questions, no subject menu
  const daily = !!route.params?.daily;
  // Mistake practice (from My Mistake Book): one subject's mistakes, or "all"
  const practice = route.params?.mistakes;
  const mixed = daily || !!practice;

  const [viewState, setViewState] = useState<QuizState>("menu");
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [loading, setLoading] = useState(false);
  const [quizSubject, setQuizSubject] = useState("Mathematics");
  // set while practising one chapter, so "Play Again" stays in it
  const [quizChapter, setQuizChapter] = useState<string | undefined>(undefined);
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
  useUrduFonts(isUrdu || urduBooks || mixed);
  // question/options area: scrolls only if its content is taller than the space it has
  const midScrollRef = useRef<any>(null);
  const [midBoxH, setMidBoxH] = useState(0);
  const [midContentH, setMidContentH] = useState(0);
  // Quiz menu: height of the space between header and footer (the tiles are sized to fit it)
  const [menuH, setMenuH] = useState(0);

  const startQuiz = useCallback(
    async (subject: string = "Mathematics", chapterId?: string) => {
      // Mathematics for Class 9 is now available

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
          ? await generateChapterQuiz(subject, cls, 10, chapterId)
          : await generateQuizAsync(10, subject, cls);
        if (newQuestions.length === 0) {
          Alert.alert("Error", "No questions available to generate a quiz.");
          return;
        }
        setQuizSubject(subject);
        setQuizChapter(chapterId);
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
      if (mixed || quizBook || !MISTAKE_CLASSES.includes(className || "Class 10")) return;
      let alive = true;
      getMistakes(className || "Class 10").then((m) => alive && setMistakeTotal(m.length));
      return () => {
        alive = false;
      };
    }, [mixed, quizBook, className, viewState]),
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
    if (isCorrect) {
      setScore((s) => s + 1);
      const list = isUrdu ? URDU_PRAISE : PRAISE;
      setPraise(list[Math.floor(Math.random() * list.length)]);
    }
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
          onPress: () => (mixed ? navigation.goBack() : setViewState("menu")),
        },
      ],
    );
  };

  // Subjects top to bottom: English, Mathematics, Urdu, Science, Social Science — each only where the class has it
  // (Class 11–12: English, Mathematics, Physics, Chemistry, Biology, Education, Political Science)
  const menuSubjects = quizSubjectsFor(className || "Class 10");
  const senior = isSeniorClass(className || "");

  const openQuizMenu = (subject: string) => {
    if (quizBooksFor(className || "Class 10", subject).length > 0)
      (navigation as any).push("Quiz", { className, quizBook: "all", quizSubject: subject });
    else startQuiz(subject);
  };

  // Class 7 English: Mixed Quiz + one button per book, then one button per chapter or poem of the chosen book.
  // Class 7 Urdu has a single list: Mixed Quiz, then every lesson and poem in serial order on the same screen.
  const renderBookMenu = () => {
    const books = quizBooksFor(className || "Class 10", bookSubject);
    const book = books.find((b) => b.key === quizBook);
    const single = !book && books.length === 1 ? books[0] : undefined;
    const chapterItems = (book || single)?.chapters.map((c) => ({
      key: c.id,
      label: urduBooks ? `${toUrduDigits(c.number)}۔ ${c.name}` : `${c.number}. ${c.name}`,
      colors: c.gradient,
      onPress: () => startQuiz(bookSubject, c.id),
    })) || [];
    const items: { key: string; label: string; colors: string[]; onPress: () => void }[] = book
      ? chapterItems
      : single
        ? [
            {
              key: "mixed",
              label: urduBooks ? "تمام اسباق کا کوئز" : "Mixed Quiz",
              colors: SUBJECT_THEME[bookSubject].colors,
              onPress: () => startQuiz(bookSubject),
            },
            ...chapterItems,
          ]
        : [
          {
            key: "mixed",
            label: urduBooks ? "تمام اسباق کا کوئز" : "Mixed Quiz",
            colors: SUBJECT_THEME[bookSubject].colors,
            onPress: () => startQuiz(bookSubject),
          },
          ...books.map((b) => ({
            key: b.key,
            label: b.book,
            colors: b.key === books[0].key ? ["#EC008C", "#FC6767"] : urduBooks ? ["#F39C12", "#D35400"] : ["#00C6FF", "#0072FF"],
            onPress: () => (navigation as any).push("Quiz", { className, quizBook: b.key, quizSubject: bookSubject }),
          })),
        ];
    return (
      <View style={styles.bookMenu}>
        <View style={styles.menuHeader}>
          <ThemedText style={[styles.subtitle, urduBooks && styles.urSubtitle]}>
            {urduBooks ? (book ? `اُردو کوئز: ${book.book}` : "اُردو کوئز") : book ? `${book.book} Quiz` : "English Quiz"}
          </ThemedText>
        </View>
        <View style={styles.subjectButtonsContainer}>
          {items.map((it) => (
            <Pressable key={it.key} testID={`button-quiz-${it.key}`} style={styles.subjectButton} onPress={it.onPress}>
              <LinearGradient
                colors={it.colors as any}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={[styles.startButton, urduBooks && styles.startButtonUr]}
              >
                <ThemedText style={[styles.startButtonText, styles.bookButtonText, urduBooks && styles.urBookButtonText]}>
                  {/* ﷺ is a tall ligature: smaller, so it stays inside the button */}
                  {it.label.includes("ﷺ") ? (
                    <>
                      {it.label.replace("ﷺ", "")}
                      <ThemedText style={styles.urSmallLigature}>ﷺ</ThemedText>
                    </>
                  ) : (
                    it.label
                  )}
                </ThemedText>
              </LinearGradient>
            </Pressable>
          ))}
        </View>
      </View>
    );
  };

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
    ];
    const rows = Math.ceil(menuSubjects.length / 2);
    const free = menuH - TOOLS_H - MENU_GAP - (rows - 1) * GRID_GAP;
    const tileH = Math.max(44, Math.min(TILE_MAX, Math.floor(free / Math.max(rows, 1))));
    const compact = tileH < TILE_COMPACT;
    return (
      <View style={styles.menuFill} onLayout={(e) => setMenuH(e.nativeEvent.layout.height)}>
        {menuH > 0 && (
          <View style={styles.menuInner}>
            <View style={styles.toolRow}>
              {tools.map((t) => (
                <Pressable
                  key={t.key}
                  testID={`button-quiz-${t.key}`}
                  style={({ pressed }) => [styles.toolTile, t.style, pressed && { transform: [{ scale: 0.96 }] }]}
                  onPress={() => go(t.route)}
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

            <View style={styles.subjectGrid}>
              {menuSubjects.map((m, i) => {
                const full = i === menuSubjects.length - 1 && menuSubjects.length % 2 === 1;
                // a compact half-width tile on a very narrow phone has no room for "Mathematics"
                const label = compact && !full && m.subject === "Mathematics" ? "Maths" : senior ? m.label : m.subject;
                return (
                  <Pressable
                    key={m.subject}
                    testID={`button-quiz-${m.subject}`}
                    style={({ pressed }) => [
                      styles.subjectButton,
                      styles.gridTile,
                      full && styles.gridTileFull,
                      pressed && { transform: [{ scale: 0.97 }] },
                    ]}
                    onPress={() => openQuizMenu(m.subject)}
                  >
                    <LinearGradient
                      colors={SUBJECT_THEME[m.subject].colors as any}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 1 }}
                      style={[styles.gridButton, { height: tileH }, (full || compact) && styles.gridButtonRow]}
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
          </View>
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
    const explanation = question.explanation ? plainText(question.explanation) : "";
    const letterOf = (i: number) => (isUrdu ? URDU_LETTERS[i] || "" : String.fromCharCode(65 + i));
    const correctText =
      correctIdx >= 0 && correctIdx < question.options.length
        ? `${letterOf(correctIdx)}${isUrdu ? ")" : "."} ${plainText(opts[correctIdx])}`
        : "";
    const middleScrolls = midContentH > midBoxH + 1;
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
      <View style={styles.quizScreen} key={currentQuestionIndex}>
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
            <View style={[styles.chip, styles.starChip]}>
              <ThemedText style={styles.chipText}>⭐ {num(score)}</ThemedText>
            </View>
            <Pressable onPress={handleQuitQuiz} style={styles.quitButton} hitSlop={8}>
              <Feather name="x-circle" size={24} color={JiguuColors.textSecondary} />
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
                : "rgba(255,255,255,0.12)";
            return <View key={i} style={[styles.progressSeg, { backgroundColor: bg }]} />;
          })}
        </View>

        {/* Question + options */}
        <View style={styles.quizMiddle} onLayout={(e) => setMidBoxH(e.nativeEvent.layout.height)}>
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
                  <ParsedText style={styles.questionText}>{withBreaks(question.question)}</ParsedText>
                )}
              </View>
            </LinearGradient>

            {/* Options: letter badge + text; after answering, green = correct, red = the wrong pick */}
            <View style={styles.optionsContainer}>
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
                  state === "correct" ? QUIZ_GREEN : state === "wrong" ? QUIZ_RED : LETTER_COLORS[index % 4];

                return (
                  <Pressable
                    key={index}
                    style={({ pressed }) => [
                      styles.optionButton,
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
                            div: { margin: 0, padding: 0, color: JiguuColors.textPrimary },
                            span: { margin: 0, padding: 0, color: JiguuColors.textPrimary },
                          }}
                        >
                          {opts[index]}
                        </ParsedText>
                      )}
                    </View>
                  </Pressable>
                );
              })}
            </View>
          </ScrollView>
        </View>

        {/* Bottom panel: appears only after an answer (feedback + Next). It takes room from the bottom of the
            question area, which scrolls internally only if it no longer fits — the page itself never scrolls. */}
        {showAnswer && (
          <View style={styles.bottomPanel}>
              <View style={[styles.feedbackCard, lastAnswerCorrect ? styles.feedbackGood : styles.feedbackBad]}>
                <ThemedText
                  style={[styles.feedbackText, isUrdu && styles.urFeedback]}
                  numberOfLines={isUrdu ? 2 : explanationQuiz ? 3 : 2}
                >
                  <ThemedText
                    style={[
                      styles.feedbackTitle,
                      isUrdu && styles.urFeedbackTitle,
                      { color: lastAnswerCorrect ? QUIZ_GREEN : QUIZ_RED },
                    ]}
                  >
                    {verdict}
                  </ThemedText>
                  {detail}
                </ThemedText>
              </View>
              <Pressable
                style={({ pressed }) => [styles.nextWrap, pressed && { opacity: 0.85 }]}
                onPress={handleNext}
              >
                <LinearGradient
                  colors={theme.colors as any}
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
    );
  };

  const resetQuiz = () => {
    if (mixed) {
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
    const tierIdx = Math.max(0, RESULT_TIERS.findIndex((t) => percentage >= t.min));
    const perfect = percentage === 100 && questions.length > 0;
    const tier = RESULT_TIERS[tierIdx];
    const words = isUrdu ? URDU_TIER_TEXT[tierIdx] : tier;
    const num = (n: number) => (isUrdu ? toUrduDigits(n) : String(n));
    const pct = isUrdu ? `${toUrduDigits(percentage)}٪` : `${percentage}%`;

    return (
      <Modal transparent visible={viewState === "result"} animationType="fade" onRequestClose={resetQuiz}>
        <View style={styles.modalOverlay}>
          {/* scrolls only where the card is taller than the screen (small phones) */}
          <ScrollView style={styles.resultScroll} contentContainerStyle={styles.resultScrollContent} bounces={false}>
          <LinearGradient
            colors={[tier.color, theme.colors[theme.colors.length - 1]] as any}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.resultFrame}
          >
            <View style={styles.resultPopup}>
              {perfect && (
                <View style={styles.perfectBanner}>
                  <ThemedText style={[styles.perfectBannerText, isUrdu && styles.urPerfectBanner]}>
                    {isUrdu ? "🎊 مبارک ہو! 🎊" : "🎊 Congratulations! 🎊"}
                  </ThemedText>
                </View>
              )}
              <ThemedText style={styles.resultConfetti}>{tier.confetti}</ThemedText>
              <View style={[styles.resultEmojiBadge, { borderColor: tier.color, backgroundColor: tier.color + "26" }]}>
                <ThemedText style={styles.resultEmoji}>{tier.emoji}</ThemedText>
              </View>
              <ThemedText style={[styles.resultTitle, isUrdu && styles.urResultTitle, { color: tier.color }]}>
                {words.title}
              </ThemedText>
              <ThemedText style={[styles.resultMessage, isUrdu && styles.urResultMessage]}>{words.message}</ThemedText>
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

              {/* Score ring */}
              <View style={[styles.scoreRing, { borderColor: tier.color }]}>
                <ThemedText style={styles.scoreRingPct}>{pct}</ThemedText>
                <ThemedText style={styles.scoreRingSub}>
                  {num(score)} / {num(questions.length)}
                </ThemedText>
              </View>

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
                      colors={theme.colors as any}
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
                    style={({ pressed }) => [styles.resultSecondary, pressed && { opacity: 0.8 }]}
                    onPress={resetQuiz}
                  >
                    <ThemedText style={styles.resultSecondaryText} numberOfLines={1}>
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
                    colors={theme.colors as any}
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
                onPress={() => startQuiz(quizSubject, quizChapter)}
              >
                <LinearGradient
                  colors={theme.colors as any}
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
                style={({ pressed }) => [styles.resultSecondary, pressed && { opacity: 0.8 }]}
                onPress={resetQuiz}
              >
                <ThemedText style={[styles.resultSecondaryText, isUrdu && styles.urButtonText]} numberOfLines={1}>
                  {isUrdu ? (quizChapter ? "دوسرا سبق منتخب کیجیے" : quizBook ? "اُردو کوئز پر واپس" : "دوسرا مضمون منتخب کیجیے") : quizChapter ? "Choose Another Chapter" : quizBook ? "Back to English Quiz" : "Choose Another Subject"}
                </ThemedText>
              </Pressable>
              </>
              )}
            </View>
          </LinearGradient>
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
    >
      {viewState === "active" ? (
        renderActiveQuiz()
      ) : viewState === "menu" && !mixed && !quizBook ? (
        renderMenu()
      ) : (
      <ScrollView
        contentContainerStyle={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {viewState === "menu" && !mixed && quizBook && renderBookMenu()}
        {viewState === "menu" && mixed && (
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

const styles = StyleSheet.create({
  scrollView: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    flexGrow: 1,
  },
  // Quiz menu: fills the space between header and footer, content centred, no scrolling
  menuFill: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
  },
  menuInner: {
    flex: 1,
    justifyContent: "center",
    gap: MENU_GAP,
  },
  menuHeader: {
    marginBottom: Spacing.xl,
    alignItems: "center",
  },
  title: {
    ...Typography.h2,
    textAlign: "center",
    marginBottom: Spacing.sm,
    fontFamily: "NotoSans_400Regular",
  },
  subtitle: {
    ...Typography.body,
    textAlign: "center",
    color: JiguuColors.textSecondary,
    fontFamily: "NotoSans_400Regular",
  },
  subjectButtonsContainer: {
    gap: Spacing.lg,
    width: "100%",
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
  startButton: {
    flexDirection: "row",
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.xl,
    alignItems: "center",
    justifyContent: "center",
  },
  startButtonText: {
    ...Typography.button,
    color: "#FFF",
    fontFamily: "NotoSans_400Regular",
  },
  // long chapter lists: grows with its buttons so the screen can scroll
  bookMenu: {
    flexGrow: 1,
    justifyContent: "center",
  },
  bookButtonText: {
    textAlign: "center",
  },
  startButtonUr: { paddingTop: 8, paddingBottom: 14 },
  urSubtitle: { fontFamily: URDU_FONT_BOLD, writingDirection: "rtl", ...urduTextBox(17, 38) },
  urBookButtonText: { fontFamily: URDU_FONT_BOLD, writingDirection: "rtl", ...urduTextBox(16, 36, 1.9, 0.7) },
  urSmallLigature: { fontFamily: URDU_FONT, fontSize: 10, color: "#FFF" },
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
  bottomPanel: {
    gap: 8,
    paddingTop: Spacing.sm,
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
  resultFrame: {
    width: "100%",
    maxWidth: 380,
    borderRadius: BorderRadius.xl + 2,
    padding: 2.5,
  },
  resultPopup: {
    backgroundColor: "#0F172A",
    borderRadius: BorderRadius.xl,
    paddingVertical: Spacing.xl,
    paddingHorizontal: Spacing.lg,
    alignItems: "center",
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
  },
  resultEmoji: {
    fontSize: 42,
    lineHeight: 52,
  },
  resultTitle: {
    fontSize: 22,
    lineHeight: 30,
    fontFamily: "NotoSans_700Bold",
    textAlign: "center",
    marginBottom: 4,
  },
  resultMessage: {
    color: "#CBD5E1",
    fontSize: 14.5,
    lineHeight: 21,
    textAlign: "center",
    marginBottom: Spacing.lg,
    paddingHorizontal: 4,
  },
  scoreRing: {
    width: 116,
    height: 116,
    borderRadius: 58,
    borderWidth: 6,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.lg,
    backgroundColor: "rgba(255,255,255,0.04)",
  },
  scoreRingPct: {
    color: "#FFFFFF",
    fontSize: 28,
    lineHeight: 36,
    fontFamily: "NotoSans_700Bold",
  },
  scoreRingSub: {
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
