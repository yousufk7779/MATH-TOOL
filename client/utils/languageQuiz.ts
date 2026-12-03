/**
 * Chapter quizzes, built offline from the MCQs already inside every chapter:
 * English (Class 7–10), Urdu (Class 7–10), Social Science (Class 7 & 8) and every Class 11 and 12 subject
 * (English, Mathematics, Physics, Chemistry, Biology = Botany + Zoology, Education, Political Science).
 * Class 8 English units have no MCQs of their own: their quiz MCQs are in data/c8EnglishQuiz.
 * Class 7 English and Class 7 Urdu quiz MCQs are in data/c7EnglishQuiz and data/c7UrduQuiz, one set per chapter
 * or poem; the Quiz screen can start a mixed quiz or a quiz of one chapter.
 *
 * Each quiz takes one random MCQ from each of `count` randomly chosen chapters, so every start or replay
 * is different and, over a few plays, every chapter is covered. Options are shuffled and the correct
 * answer letter is remapped to the new position. Chapter MCQs are read from the offline content files
 * (assets/content, via contentStore) — no network.
 */
import { loadChapterContent } from "@/data/contentStore";
import { C9_ENGLISH } from "@/data/c9English";
import { C10_ENGLISH } from "@/data/c10English";
import { C7_ENGLISH } from "@/data/c7English";
import { c7EnglishQuizMcqs } from "@/data/c7EnglishQuiz";
import { C8_ENGLISH } from "@/data/c8English";
import { c8EnglishQuizMcqs } from "@/data/c8EnglishQuiz";
import { C7_URDU } from "@/data/c7Urdu";
import { c7UrduQuizMcqs } from "@/data/c7UrduQuiz";
import { C8_URDU } from "@/data/c8Urdu";
import { C9_URDU } from "@/data/c9Urdu";
import { C10_URDU } from "@/data/c10Urdu";
import { otherSubjectsData } from "@/data/chapters";
import type { QuizQuestion } from "@/utils/quiz-engine";
import { stripOptionLabels } from "@/utils/option-labels";

export type LanguageQuizSubject = "English" | "Urdu";

type ChapterRef = { id: string; name: string };
/** History + Geography + Civics chapters of a class's Social Science, in book order */
const sstChapters = (key: string): ChapterRef[] =>
  Object.values(otherSubjectsData[key] || {})
    .flat()
    .filter((c) => /-(hist|geo|civ)-\d+$/.test(c.id))
    .map((c) => ({ id: c.id, name: c.name }));

/** One Class 11 or 12 subject's chapters, in book order, from the class's chapter lists */
const seniorChapters = (key: string, ...topics: string[]): ChapterRef[] =>
  (topics.length
    ? topics.flatMap((t) => otherSubjectsData[key]?.[t] || [])
    : Object.values(otherSubjectsData[key] || {}).flat()
  ).map((c) => ({ id: c.id, name: c.name }));
const seniorLists = (cls: string): Record<string, ChapterRef[]> => ({
  English: seniorChapters(`${cls} English`),
  Mathematics: seniorChapters(`${cls} Science`, "Mathematics"),
  Physics: seniorChapters(`${cls} Science`, "Physics"),
  Chemistry: seniorChapters(`${cls} Science`, "Chemistry"),
  Biology: seniorChapters(`${cls} Science`, "Botany", "Zoology"),
  Education: seniorChapters(`${cls} Arts`, "Education"),
  "Political Science": seniorChapters(`${cls} Arts`, "Political Science"),
});

const CHAPTER_LISTS: Record<string, Record<string, ChapterRef[]>> = {
  "Class 7": {
    English: C7_ENGLISH,
    // lessons and poems in the book's serial order (Exam Mode lists them like this)
    Urdu: [...C7_URDU].sort((a, b) => a.number - b.number),
    "Social Science": sstChapters("Class 7 Social Science"),
  },
  "Class 8": {
    English: C8_ENGLISH,
    Urdu: C8_URDU,
    "Social Science": sstChapters("Class 8 Social Science"),
  },
  "Class 9": { English: C9_ENGLISH, Urdu: C9_URDU },
  "Class 10": { English: C10_ENGLISH, Urdu: C10_URDU },
  "Class 11": seniorLists("Class 11"),
  "Class 12": seniorLists("Class 12"),
};

/** true when this class + subject quiz is built from chapter MCQs */
export function hasChapterQuiz(className: string, subject: string): boolean {
  return (CHAPTER_LISTS[className]?.[subject]?.length || 0) > 0;
}
/** English/Urdu chapter quiz available for this class */
export function hasLanguageQuiz(className: string, subject: string): boolean {
  return (
    (subject === "English" || subject === "Urdu") &&
    hasChapterQuiz(className, subject)
  );
}

/** A book, or a section of a book, in the Quiz screen's chapter picker */
export interface QuizBook {
  key: string;
  book: string;
  chapters: { id: string; number: number; name: string; gradient: string[] }[];
}

/** Books whose chapters can be practised one by one; a chapter is listed once its quiz is ready */
export function quizBooksFor(className: string, subject: string): QuizBook[] {
  if (className !== "Class 7") return [];
  const books: QuizBook[] =
    subject === "English"
      ? ["Melody", "Let's Read"].map((book) => ({
          key: book,
          book,
          chapters: C7_ENGLISH.filter(
            (c) => c.book === book && c7EnglishQuizMcqs(c.id).length > 0,
          ),
        }))
      : subject === "Urdu"
        ? // one list of every lesson and poem in the book's serial order (not split into نثر / نظم)
          [
            {
              key: "Lessons",
              book: "اسباق",
              chapters: C7_URDU.filter((c) => c7UrduQuizMcqs(c.id).length > 0).sort(
                (a, b) => a.number - b.number,
              ),
            },
          ]
        : [];
  return books.filter((b) => b.chapters.length > 0);
}


const shuffle = <T>(arr: T[]): T[] => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

export interface ChapterMcq {
  id?: string;
  question: string;
  options: string[];
  correctAnswer: string;
  explanation?: string;
}

/** One chapter MCQ -> quiz question with shuffled options and the answer letter remapped */
function toQuizQuestion(
  m: ChapterMcq,
  chapterId: string,
  chapterTitle: string,
  subject: string,
): QuizQuestion | null {
  const correctOld =
    String(m.correctAnswer || "")
      .trim()
      .toUpperCase()
      .charCodeAt(0) - 65;
  if (
    !Array.isArray(m.options) ||
    correctOld < 0 ||
    correctOld >= m.options.length
  )
    return null;
  // the stored letters ("A):   …", "الف)   …") would be wrong after shuffling: drop them first
  const opts = stripOptionLabels(m.options);
  const order = shuffle(opts.map((_, i) => i));
  return {
    id: m.id || `${chapterId}-mcq`,
    question: m.question,
    options: order.map((i) => opts[i]),
    correctAnswer: String.fromCharCode(65 + order.indexOf(correctOld)),
    chapterId,
    chapterTitle,
    subject,
    explanation: m.explanation,
  };
}

export function generateLanguageQuiz(
  subject: LanguageQuizSubject,
  className: string,
  count: number = 10,
): Promise<QuizQuestion[]> {
  return generateChapterQuiz(subject, className, count);
}

/** Chapters of a class's subject that has chapter quizzes (see CHAPTER_LISTS), in book order */
export function languageChapters(className: string, subject: string): { id: string; name: string }[] {
  return CHAPTER_LISTS[className]?.[subject] || [];
}

/** One chapter's MCQs: from the quiz banks (Class 7 English and Urdu, Class 8 English) or the chapter itself */
export async function getChapterMcqs(chapterId: string): Promise<ChapterMcq[]> {
  const quizOnly: ChapterMcq[] = chapterId.startsWith("c7-eng-")
    ? c7EnglishQuizMcqs(chapterId)
    : chapterId.startsWith("c7-urdu-")
      ? c7UrduQuizMcqs(chapterId)
      : c8EnglishQuizMcqs(chapterId);
  if (quizOnly.length) return quizOnly;
  try {
    const content: any = await loadChapterContent(chapterId);
    return Array.isArray(content?.mcqs) ? content.mcqs : [];
  } catch {
    return [];
  }
}

/** Pass `chapterId` for a quiz of that chapter only */
export async function generateChapterQuiz(
  subject: string,
  className: string,
  count: number = 10,
  chapterId?: string,
): Promise<QuizQuestion[]> {
  const all = CHAPTER_LISTS[className]?.[subject];
  if (!all) return [];
  const chapters = chapterId ? all.filter((c) => c.id === chapterId) : all;

  // load each chapter's MCQs once (offline content files, read in parallel)
  const pools = (
    await Promise.all(
      shuffle(chapters).map(async (ch) => ({
        ch,
        mcqs: shuffle<ChapterMcq>(await getChapterMcqs(ch.id)),
      })),
    )
  ).filter((p) => p.mcqs.length > 0);

  // round-robin over the shuffled chapters: one question per chapter, then a second round if needed
  const picked: QuizQuestion[] = [];
  for (
    let round = 0;
    picked.length < count && pools.some((p) => p.mcqs.length > round);
    round++
  ) {
    for (const p of pools) {
      if (picked.length >= count) break;
      const m = p.mcqs[round];
      if (!m) continue;
      const q = toQuizQuestion(m, p.ch.id, p.ch.name, subject.toLowerCase());
      if (q) picked.push(q);
    }
  }
  return shuffle(picked);
}
