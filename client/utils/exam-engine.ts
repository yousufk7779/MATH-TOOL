/**
 * Exam Mode (Class 7–12): a timed test of 10, 20 or 30 MCQs from one chapter or a whole subject,
 * built from the chapters' own MCQs (Class 7 English/Urdu and Class 8 English from their quiz banks).
 * 1 minute per question. The last 10 results are kept on this phone (AsyncStorage).
 */
import AsyncStorage from "@react-native-async-storage/async-storage";
import { CONTENT_ASSETS } from "@/data/contentAssets";
import { getChapter } from "@/data/chapters";
import { getChapterMcqs, languageChapters } from "@/utils/languageQuiz";
import {
  chapterMcqToQuestion,
  classOfChapter,
  subjectOfChapter,
} from "@/utils/mistake-book";
import type { QuizQuestion } from "@/utils/quiz-engine";
import { stripOptionLabels } from "@/utils/option-labels";

export const EXAM_SIZES = [10, 20, 30];
export const SECONDS_PER_QUESTION = 60;

export interface ExamChapter {
  id: string;
  name: string;
}

// unused leftover entries in the content list (not shown anywhere in the app)
const LEFTOVER = /^eng-|^c[78]-sci-(bio|chem|phy)-\d+$/;
// Social Science book order
const SST_ORDER = ["his", "geo", "civ", "eco"];

function sortKey(id: string): [number, number, string] {
  const part = SST_ORDER.findIndex((p) =>
    new RegExp(`(^|-)${p}(-|$)`).test(id),
  );
  const num = Number((id.match(/(\d+)(?!.*\d)/) || [])[1] || 0);
  return [part < 0 ? 0 : part, num, id];
}

/** Chapters of a class's subject, in book order */
export function examChapters(cls: string, subject: string): ExamChapter[] {
  const lang = languageChapters(cls, subject);
  if (lang.length) return lang;
  return Object.keys(CONTENT_ASSETS)
    .filter(
      (id) =>
        !LEFTOVER.test(id) &&
        classOfChapter(id) === cls &&
        subjectOfChapter(id) === subject,
    )
    .sort((a, b) => {
      const [pa, na, ia] = sortKey(a);
      const [pb, nb, ib] = sortKey(b);
      return pa - pb || na - nb || ia.localeCompare(ib);
    })
    .map((id) => ({ id, name: getChapter(id)?.name || id }));
}

const shuffle = <T>(a: T[]): T[] => {
  const s = [...a];
  for (let i = s.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [s[i], s[j]] = [s[j], s[i]];
  }
  return s;
};

/** Options in a random order (the answer letter follows), so the right answer is not always in one place */
function shuffleOptions(q: QuizQuestion): QuizQuestion {
  const correct = (q.correctAnswer || "").trim().toUpperCase().charCodeAt(0) - 65;
  if (correct < 0 || correct >= q.options.length) return q;
  // the stored letters ("A):   …") would be wrong after shuffling: drop them first
  const opts = stripOptionLabels(q.options);
  const order = shuffle(opts.map((_, i) => i));
  return {
    ...q,
    options: order.map((i) => opts[i]),
    correctAnswer: String.fromCharCode(65 + order.indexOf(correct)),
  };
}

/** All MCQs of the given chapters, in quiz form, grouped per chapter */
async function pools(chapters: ExamChapter[]): Promise<QuizQuestion[][]> {
  const all = await Promise.all(
    chapters.map(async (ch) =>
      (await getChapterMcqs(ch.id))
        .map((m) => chapterMcqToQuestion(m as any, ch.id, ch.name))
        .filter((q): q is QuizQuestion => !!q),
    ),
  );
  return all.filter((p) => p.length > 0);
}

/** How many MCQs a chapter (or the whole subject, chapterId undefined) has */
export async function examSupply(chapters: ExamChapter[]): Promise<number> {
  return (await pools(chapters)).reduce((n, p) => n + p.length, 0);
}

/**
 * The exam's questions: one chapter's MCQs shuffled, or for a whole subject a round over the
 * shuffled chapters (one question each, then again) so every chapter is tested.
 */
export async function buildExam(
  chapters: ExamChapter[],
  size: number,
): Promise<QuizQuestion[]> {
  const groups = (await pools(chapters)).map((g) => shuffle(g));
  const out: QuizQuestion[] = [];
  const order = shuffle(groups);
  for (
    let round = 0;
    out.length < size && order.some((g) => g.length > round);
    round++
  ) {
    for (const g of order) {
      if (out.length >= size) break;
      if (g[round]) out.push(g[round]);
    }
  }
  return shuffle(out).map(shuffleOptions);
}

// ---- history ---------------------------------------------------------------------------------
export interface ExamRecord {
  cls: string;
  subject: string;
  /** chapter name, or undefined for a whole-subject exam */
  chapter?: string;
  score: number;
  total: number;
  /** seconds taken */
  secs: number;
  /** finished at (ms) */
  at: number;
}

const HISTORY_KEY = "@jiguu_exams_v1";
const KEEP = 10;

export async function getExamHistory(cls: string): Promise<ExamRecord[]> {
  try {
    const raw = await AsyncStorage.getItem(HISTORY_KEY);
    const all: ExamRecord[] = raw ? JSON.parse(raw) : [];
    return all.filter((r) => r.cls === cls);
  } catch {
    return [];
  }
}

export async function saveExam(rec: ExamRecord): Promise<void> {
  try {
    const raw = await AsyncStorage.getItem(HISTORY_KEY);
    const all: ExamRecord[] = raw ? JSON.parse(raw) : [];
    const mine = [rec, ...all.filter((r) => r.cls === rec.cls)].slice(0, KEEP);
    await AsyncStorage.setItem(
      HISTORY_KEY,
      JSON.stringify([...mine, ...all.filter((r) => r.cls !== rec.cls)]),
    );
  } catch {
    // storage unavailable: the result is still shown
  }
}
