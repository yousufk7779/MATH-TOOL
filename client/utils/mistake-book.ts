/**
 * My Mistake Book (Class 7–12): every MCQ answered wrong in a Quiz, the Daily Challenge, Exam Mode
 * or a chapter's MCQ tab is kept here, per class and subject, so the student can practise only
 * those. A question answered right twice in a row in practice leaves the book; a wrong answer
 * starts its count again. Stored on this phone only (AsyncStorage).
 */
import AsyncStorage from "@react-native-async-storage/async-storage";
import type { QuizQuestion } from "@/utils/quiz-engine";
import { classOfChapter, subjectOfChapter } from "@/utils/chapter-info";

export { classOfChapter, subjectOfChapter };

const KEY = "@jiguu_mistakes_v1";
const KEEP_PER_CLASS = 300;
export const RIGHT_TO_CLEAR = 2;
export const MISTAKE_CLASSES = ["Class 7", "Class 8", "Class 9", "Class 10", "Class 11", "Class 12"];

export interface Mistake {
  key: string;
  cls: string;
  /** quiz subject, e.g. "Science" */
  subject: string;
  q: QuizQuestion;
  /** right answers in a row while practising */
  right: number;
  /** when it was last answered wrong (ms) */
  at: number;
}

/** A practice question remembers where it came from in the book */
export interface PracticeQuestion extends QuizQuestion {
  quizSubject: string;
  mistakeKey: string;
  /** right answers in a row so far (shown as ticks while practising) */
  right: number;
}

const keyOf = (q: QuizQuestion) =>
  `${q.chapterId || ""}|${q.id || ""}|${(q.question || "").slice(0, 80)}`;

let cache: Mistake[] | null = null;
async function load(): Promise<Mistake[]> {
  if (cache) return cache;
  try {
    const raw = await AsyncStorage.getItem(KEY);
    cache = raw ? (JSON.parse(raw) as Mistake[]) : [];
  } catch {
    cache = [];
  }
  return cache;
}
async function save(list: Mistake[]) {
  cache = list;
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    // storage full or unavailable: keep the list for this session
  }
}

/** Save questions answered wrong. Returns how many were new to the book. */
export async function addMistakes(
  cls: string,
  items: { subject: string; q: QuizQuestion }[],
): Promise<number> {
  if (!MISTAKE_CLASSES.includes(cls) || !items.length) return 0;
  const list = [...(await load())];
  let added = 0;
  const now = Date.now();
  for (const { subject, q } of items) {
    if (!q || !q.question || !Array.isArray(q.options)) continue;
    const key = keyOf(q);
    const old = list.findIndex((m) => m.key === key && m.cls === cls);
    if (old >= 0) {
      list[old] = { ...list[old], right: 0, at: now };
    } else {
      // keep only what practice needs (no extra fields such as quizSubject from the source)
      const {
        id,
        question,
        options,
        correctAnswer,
        chapterId,
        chapterTitle,
        explanation,
      } = q;
      list.push({
        key,
        cls,
        subject,
        q: {
          id,
          question,
          options,
          correctAnswer,
          chapterId,
          chapterTitle,
          explanation,
        },
        right: 0,
        at: now,
      });
      added++;
    }
  }
  // per class, drop the oldest beyond the limit
  const mine = list.filter((m) => m.cls === cls).sort((a, b) => b.at - a.at);
  const drop = new Set(mine.slice(KEEP_PER_CLASS).map((m) => m.key));
  await save(list.filter((m) => m.cls !== cls || !drop.has(m.key)));
  return added;
}

export async function getMistakes(cls: string): Promise<Mistake[]> {
  return (await load()).filter((m) => m.cls === cls);
}

/** Mistakes per subject for a class, e.g. { Science: 4, Urdu: 2 } */
export async function mistakeCounts(
  cls: string,
): Promise<Record<string, number>> {
  const out: Record<string, number> = {};
  for (const m of await getMistakes(cls))
    out[m.subject] = (out[m.subject] || 0) + 1;
  return out;
}

const shuffle = <T>(a: T[]): T[] => {
  const s = [...a];
  for (let i = s.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [s[i], s[j]] = [s[j], s[i]];
  }
  return s;
};

/** Up to `count` mistakes to practise: one subject, or all ("all") */
export async function practiceSet(
  cls: string,
  subject: string,
  count = 10,
): Promise<PracticeQuestion[]> {
  const mine = (await getMistakes(cls)).filter(
    (m) => subject === "all" || m.subject === subject,
  );
  return shuffle(mine)
    .slice(0, count)
    .map((m) => ({ ...m.q, quizSubject: m.subject, mistakeKey: m.key, right: m.right || 0 }));
}

/** After practice: right answers count toward leaving the book, a wrong one starts again. Returns how many left. */
export async function recordPractice(
  cls: string,
  results: { key: string; correct: boolean }[],
): Promise<number> {
  const list = [...(await load())];
  const done = new Set<string>();
  for (const r of results) {
    const i = list.findIndex((m) => m.key === r.key && m.cls === cls);
    if (i < 0) continue;
    const right = r.correct ? list[i].right + 1 : 0;
    if (right >= RIGHT_TO_CLEAR) done.add(r.key);
    list[i] = { ...list[i], right, at: r.correct ? list[i].at : Date.now() };
  }
  await save(list.filter((m) => m.cls !== cls || !done.has(m.key)));
  return done.size;
}

// ---- chapter MCQ tab -----------------------------------------------------------------------
/** A chapter MCQ ({ options, correctAnswer: "a".."d" or the option text }) in quiz form */
export function chapterMcqToQuestion(
  mcq: {
    id?: string;
    question: string;
    options: string[];
    correctAnswer: string;
    explanation?: string;
  },
  chapterId: string,
  chapterTitle: string,
): QuizQuestion | null {
  const opts = mcq.options || [];
  let idx = -1;
  const ans = (mcq.correctAnswer || "").trim();
  if (ans.length === 1 && /[a-z]/i.test(ans))
    idx = ans.toLowerCase().charCodeAt(0) - 97;
  else idx = opts.indexOf(ans);
  if (idx < 0 || idx >= opts.length) return null;
  return {
    id: mcq.id || `${chapterId}-mcq`,
    question: mcq.question,
    options: opts,
    correctAnswer: String.fromCharCode(65 + idx),
    chapterId,
    chapterTitle,
    explanation: mcq.explanation,
  };
}
