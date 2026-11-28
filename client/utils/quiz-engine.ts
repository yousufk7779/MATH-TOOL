import easyMathsMcqs from "../data/easy_mcqs_maths.json";
import easyScienceMcqs from "../data/easy_mcqs_science.json";
import easyScienceC9Mcqs from "../data/easy_mcqs_science_c9.json";
import easyScienceC8Mcqs from "../data/easy_mcqs_science_c8.json";
import easyScienceC7Mcqs from "../data/easy_mcqs_science_c7.json";
import easyMathC9Mcqs from "../data/easy_mcqs_math_c9.json";
import easyMathC8Mcqs from "../data/easy_mcqs_math_c8.json";
import easyMathC7Mcqs from "../data/easy_mcqs_math_c7.json";
import easySstC7Mcqs from "../data/easy_mcqs_sst_c7.json";
import easySstMcqs from "../data/easy_mcqs_sst.json";
import easySstC9Mcqs from "../data/easy_mcqs_sst_c9.json";


export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: string;
  chapterId: string;
  chapterTitle: string;
  subject?: string;
  /** short note shown after answering (English/Urdu chapter MCQs have one) */
  explanation?: string;
}

const shuffleArray = <T>(array: T[]): T[] => {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
};

export const generateQuizAsync = async (
  questionCount: number = 10,
  subject: string = "Mathematics",
  className: string = "Class 10",
): Promise<QuizQuestion[]> => {
  if (className === "Class 7") {
    if (subject === "Mathematics") {
      const mathMcqs = easyMathC7Mcqs as QuizQuestion[];
      return shuffleArray(mathMcqs).slice(0, questionCount);
    }
    if (subject === "Science") {
      const scienceMcqs = easyScienceC7Mcqs as QuizQuestion[];
      return shuffleArray(scienceMcqs).slice(0, questionCount);
    }
    if (subject === "Social Science") {
      const sstMcqs = easySstC7Mcqs as QuizQuestion[];
      return shuffleArray(sstMcqs).slice(0, questionCount);
    }
    return [];
  }

  if (className === "Class 8") {
    if (subject === "Mathematics") {
      const mathMcqs = easyMathC8Mcqs as QuizQuestion[];
      return shuffleArray(mathMcqs).slice(0, questionCount);
    }
    if (subject === "Science") {
      const scienceMcqs = easyScienceC8Mcqs as QuizQuestion[];
      const physics = scienceMcqs.filter((q) => q.subject === "physics");
      const chemistry = scienceMcqs.filter((q) => q.subject === "chemistry");
      const life = scienceMcqs.filter((q) => q.subject === "life");

      // Pick 3 from each category (total 9) to ensure balance
      const p3 = shuffleArray(physics).slice(0, 3);
      const c3 = shuffleArray(chemistry).slice(0, 3);
      const l3 = shuffleArray(life).slice(0, 3);

      const selectedIds = new Set([...p3, ...c3, ...l3].map((q) => q.id));
      const remaining = scienceMcqs.filter((q) => !selectedIds.has(q.id));

      // Pick remaining 1 randomly to make it 10
      const r1 = shuffleArray(remaining).slice(
        0,
        questionCount - selectedIds.size,
      );

      const finalSet = [...p3, ...c3, ...l3, ...r1];
      return shuffleArray(finalSet);
    }
    return [];
  }

  if (className === "Class 9") {
    if (subject === "Mathematics") {
      const mathMcqs = easyMathC9Mcqs as QuizQuestion[];
      return shuffleArray(mathMcqs).slice(0, questionCount);
    }
    // Fallback for Science C9
    if (subject === "Science") {
      const scienceMcqs = easyScienceC9Mcqs as QuizQuestion[];
      const physics = scienceMcqs.filter((q) => q.subject === "physics");
      const chemistry = scienceMcqs.filter((q) => q.subject === "chemistry");
      const life = scienceMcqs.filter((q) => q.subject === "life");

      // Pick 3 from each category (total 9) to ensure balance in C9
      const p3 = shuffleArray(physics).slice(0, 3);
      const c3 = shuffleArray(chemistry).slice(0, 3);
      const l3 = shuffleArray(life).slice(0, 3);

      const selectedIds = new Set([...p3, ...c3, ...l3].map((q) => q.id));
      const remaining = scienceMcqs.filter((q) => !selectedIds.has(q.id));

      // Pick remaining 1 randomly to make it 10
      const r1 = shuffleArray(remaining).slice(
        0,
        questionCount - selectedIds.size,
      );

      const finalSet = [...p3, ...c3, ...l3, ...r1];
      return shuffleArray(finalSet);
    }
    if (subject === "Social Science") {
      const sstMcqs = easySstC9Mcqs as QuizQuestion[];
      
      const history = sstMcqs.filter((q) => q.subject === "history");
      const geography = sstMcqs.filter((q) => q.subject === "geography");
      const civics = sstMcqs.filter((q) => q.subject === "civics");
      const economics = sstMcqs.filter((q) => q.subject === "economics");

      // Pick 2 from each category (total 8) to ensure balance
      const h2 = shuffleArray(history).slice(0, 2);
      const g2 = shuffleArray(geography).slice(0, 2);
      const c2 = shuffleArray(civics).slice(0, 2);
      const e2 = shuffleArray(economics).slice(0, 2);

      const selectedIds = new Set([...h2, ...g2, ...c2, ...e2].map((q) => q.id));
      const remaining = sstMcqs.filter((q) => !selectedIds.has(q.id));

      // Pick remaining 2 randomly to make it 10
      const r2 = shuffleArray(remaining).slice(
        0,
        questionCount - selectedIds.size,
      );

      const finalSet = [...h2, ...g2, ...c2, ...e2, ...r2];
      return shuffleArray(finalSet);
    }
    // Fallback for Maths C9 if ever needed
    return [];
  }

  if (subject === "Mathematics") {
    return shuffleArray(easyMathsMcqs as QuizQuestion[]).slice(
      0,
      questionCount,
    );
  }

  if (subject === "Science") {
    const scienceMcqs = easyScienceMcqs as QuizQuestion[];
    const physics = scienceMcqs.filter((q) => q.subject === "physics");
    const chemistry = scienceMcqs.filter((q) => q.subject === "chemistry");
    const life = scienceMcqs.filter((q) => q.subject === "life");

    // Pick 2 from each category
    const p2 = shuffleArray(physics).slice(0, 2);
    const c2 = shuffleArray(chemistry).slice(0, 2);
    const l2 = shuffleArray(life).slice(0, 2);

    const selectedIds = new Set([...p2, ...c2, ...l2].map((q) => q.id));
    const remaining = scienceMcqs.filter((q) => !selectedIds.has(q.id));

    // Pick remaining 4 randomly
    const r4 = shuffleArray(remaining).slice(
      0,
      questionCount - selectedIds.size,
    );

    const finalSet = [...p2, ...c2, ...l2, ...r4];
    return shuffleArray(finalSet);
  }

  if (subject === "Social Science") {
    const sstMcqs = easySstMcqs as QuizQuestion[];
    return shuffleArray(sstMcqs).slice(0, questionCount);
  }

  return [];
};

export const generateQuiz = (questionCount: number = 10): QuizQuestion[] => {
  return [];
};
