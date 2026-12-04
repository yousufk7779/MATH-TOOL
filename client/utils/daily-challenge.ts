/**
 * Daily Challenge: 10 MCQs a day from the student's class (Class 7–10) or Class 11/12 stream
 * (Science or Arts), mixed across its quiz subjects, and a day streak. Everything stays on this phone
 * (AsyncStorage), no network.
 *
 * - The day's set is made once (first open of the day) and saved, so it stays the same all day.
 * - Only the first finish of a day counts: score saved, streak +1 if yesterday was done too, else 1.
 * - A missed day breaks the streak (shown as 0 until the next challenge is done).
 */
import AsyncStorage from "@react-native-async-storage/async-storage";
import { generateQuizAsync, QuizQuestion } from "@/utils/quiz-engine";
import { generateChapterQuiz, hasChapterQuiz } from "@/utils/languageQuiz";
import { baseClass, streamSubjects } from "@/utils/quizSubjects";

/** What the student can choose: a class, or for Class 11 and 12 a class + stream */
export const DAILY_CLASSES = [
  "Class 7",
  "Class 8",
  "Class 9",
  "Class 10",
  "Class 11 Science",
  "Class 11 Arts",
  "Class 12 Science",
  "Class 12 Arts",
];
const KEY = "@jiguu_daily_v1";
const QUESTIONS = 10;

export interface DailyQuestion extends QuizQuestion {
  /** quiz subject this question comes from, e.g. "Urdu" */
  quizSubject: string;
}

interface DailyData {
  cls?: string;
  streak: number;
  bestStreak: number;
  /** last day (YYYY-MM-DD) the challenge was finished */
  lastDone?: string;
  /** today's set and, once finished, its first score */
  day?: {
    date: string;
    cls: string;
    questions: DailyQuestion[];
    score?: number;
  };
}

export interface DailyStatus {
  cls?: string;
  /** current streak; 0 if a day was missed */
  streak: number;
  bestStreak: number;
  doneToday: boolean;
  todayScore?: number;
}

/** Local calendar day, e.g. "2026-12-03" */
export function dayKey(d: Date = new Date()): string {
  const m = d.getMonth() + 1;
  const day = d.getDate();
  return `${d.getFullYear()}-${m < 10 ? "0" : ""}${m}-${day < 10 ? "0" : ""}${day}`;
}
function yesterdayKey(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return dayKey(d);
}

async function load(): Promise<DailyData> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    if (raw) return { streak: 0, bestStreak: 0, ...JSON.parse(raw) };
  } catch {
    // unreadable: start fresh
  }
  return { streak: 0, bestStreak: 0 };
}
async function save(d: DailyData) {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(d));
  } catch {
    // storage full or unavailable: the challenge still works for this session
  }
}

function statusOf(d: DailyData): DailyStatus {
  const today = dayKey();
  const alive = d.lastDone === today || d.lastDone === yesterdayKey();
  const doneToday = d.lastDone === today && d.day?.date === today;
  return {
    cls: d.cls,
    streak: alive ? d.streak : 0,
    bestStreak: d.bestStreak,
    doneToday,
    todayScore: doneToday ? d.day?.score : undefined,
  };
}

export async function getDailyStatus(): Promise<DailyStatus> {
  return statusOf(await load());
}

export async function setDailyClass(cls: string): Promise<DailyStatus> {
  const d = await load();
  d.cls = cls;
  // a set made for another class is replaced (only if today's was not finished yet)
  if (d.day && d.day.cls !== cls && d.day.score === undefined)
    d.day = undefined;
  await save(d);
  return statusOf(d);
}

const shuffle = <T>(a: T[]): T[] => {
  const s = [...a];
  for (let i = s.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [s[i], s[j]] = [s[j], s[i]];
  }
  return s;
};

/** 10 questions spread over the class's (or stream's) subjects, e.g. 2 each for 5 subjects */
async function makeSet(choice: string): Promise<DailyQuestion[]> {
  const cls = baseClass(choice);
  const subjects = streamSubjects(choice);
  if (!subjects.length) return [];
  const per = Math.ceil(QUESTIONS / subjects.length);
  // a few spare questions per subject, so a subject that has too few still leaves 10 in all
  const groups = await Promise.all(
    subjects.map(async (subject) => {
      try {
        const qs = hasChapterQuiz(cls, subject)
          ? await generateChapterQuiz(subject, cls, per + 3)
          : await generateQuizAsync(per + 3, subject, cls);
        return qs.map((q) => ({ ...q, quizSubject: subject }));
      } catch {
        return [] as DailyQuestion[];
      }
    }),
  );
  // take round by round (one from each subject), so subjects stay balanced
  const picked: DailyQuestion[] = [];
  const seen = new Set<string>();
  for (
    let round = 0;
    picked.length < QUESTIONS && groups.some((g) => g.length > round);
    round++
  ) {
    for (const g of groups) {
      const q = g[round];
      if (!q || picked.length >= QUESTIONS) continue;
      const key = q.id + "|" + q.question;
      if (seen.has(key)) continue;
      seen.add(key);
      picked.push(q);
    }
  }
  return shuffle(picked);
}

/** Today's questions for the chosen class: made on the first open of the day, then reused */
export async function getTodaySet(): Promise<{
  cls: string;
  questions: DailyQuestion[];
} | null> {
  const d = await load();
  if (!d.cls) return null;
  const today = dayKey();
  if (
    d.day &&
    d.day.date === today &&
    d.day.cls === d.cls &&
    d.day.questions.length
  ) {
    return { cls: d.cls, questions: d.day.questions };
  }
  const questions = await makeSet(d.cls);
  if (!questions.length) return null;
  d.day = { date: today, cls: d.cls, questions };
  await save(d);
  return { cls: d.cls, questions };
}

/**
 * Record a finished challenge. Only the first finish of the day counts toward the score and streak.
 * Returns the new status and whether this finish counted.
 */
export async function finishToday(
  score: number,
): Promise<DailyStatus & { counted: boolean }> {
  const d = await load();
  const today = dayKey();
  if (d.lastDone === today) return { ...statusOf(d), counted: false };
  d.streak = d.lastDone === yesterdayKey() ? d.streak + 1 : 1;
  d.bestStreak = Math.max(d.bestStreak, d.streak);
  d.lastDone = today;
  if (d.day && d.day.date === today) d.day.score = score;
  await save(d);
  return { ...statusOf(d), counted: true };
}

const SCIENCE_SUBJECTS = ["Mathematics", "Physics", "Chemistry", "Biology"];
const ARTS_SUBJECTS = ["Education", "Political Science"];

/**
 * The card follows the class the student is using: opening a class on the first screen or finishing
 * one of its quizzes makes it the Daily Challenge class (the class chip can still change it by hand).
 * Class 11/12: the stream comes from the quiz subject; with no subject (or English) the current
 * stream of that class is kept, else Science.
 */
export async function followClass(className: string, subject?: string): Promise<void> {
  const cls = baseClass(className || "");
  if (!["Class 7", "Class 8", "Class 9", "Class 10", "Class 11", "Class 12"].includes(cls)) return;
  const d = await load();
  let target = cls;
  if (cls === "Class 11" || cls === "Class 12") {
    if (subject && SCIENCE_SUBJECTS.includes(subject)) target = `${cls} Science`;
    else if (subject && ARTS_SUBJECTS.includes(subject)) target = `${cls} Arts`;
    else target = d.cls && baseClass(d.cls) === cls ? d.cls : `${cls} Science`;
  }
  if (d.cls === target) return;
  await setDailyClass(target);
}
