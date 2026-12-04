/**
 * Quiz subjects shared by the Quiz menu and the My Progress screen: order, labels, colours and emoji.
 * All local — no network.
 */
import { JiguuColors } from "@/constants/theme";
import { hasChapterQuiz, hasLanguageQuiz } from "@/utils/languageQuiz";

export const SUBJECT_THEME: Record<string, { colors: string[]; emoji: string }> = {
  Mathematics: { colors: JiguuColors.gradients.pink as string[], emoji: "🧮" },
  Science: { colors: JiguuColors.gradients.blue as string[], emoji: "🔬" },
  "Social Science": { colors: JiguuColors.gradients.purple as string[], emoji: "🌍" },
  English: { colors: JiguuColors.gradients.green as string[], emoji: "📖" },
  Urdu: { colors: JiguuColors.gradients.teal as string[], emoji: "✒️" },
  // Class 11–12: with English and Mathematics above, seven different colours (green, pink, blue,
  // orange-red, teal, amber, purple), so no two subject tiles look alike
  Physics: { colors: JiguuColors.gradients.blue as string[], emoji: "🧲" },
  Chemistry: { colors: JiguuColors.gradients.deepOrange as string[], emoji: "⚗️" },
  Biology: { colors: JiguuColors.gradients.teal as string[], emoji: "🧬" },
  Education: { colors: ["#FFCA28", "#FFA000", "#FF6F00"], emoji: "🎓" },
  "Political Science": { colors: JiguuColors.gradients.purple as string[], emoji: "🏛️" },
};

/** Quiz menu, top to bottom (Class 7–10) */
export const QUIZ_MENU: { subject: string; label: string }[] = [
  { subject: "English", label: "English Quiz" },
  { subject: "Mathematics", label: "Maths Quiz" },
  { subject: "Urdu", label: "Urdu Quiz" },
  { subject: "Science", label: "Science Quiz" },
  { subject: "Social Science", label: "Social Science Quiz" },
];

/** Class 11–12 quiz menu: Science stream subjects, then Arts stream subjects */
export const SENIOR_QUIZ_MENU: { subject: string; label: string }[] = [
  { subject: "English", label: "English" },
  { subject: "Mathematics", label: "Mathematics" },
  { subject: "Physics", label: "Physics" },
  { subject: "Chemistry", label: "Chemistry" },
  { subject: "Biology", label: "Biology" },
  { subject: "Education", label: "Education" },
  { subject: "Political Science", label: "Political Science" },
];

export const isSeniorClass = (className: string) =>
  className === "Class 11" || className === "Class 12";

/** The quiz subjects a class has, in menu order */
export function quizSubjectsFor(className: string): { subject: string; label: string }[] {
  if (isSeniorClass(className))
    return SENIOR_QUIZ_MENU.filter((m) => hasChapterQuiz(className, m.subject));
  return QUIZ_MENU.filter((m) => {
    if (m.subject === "English" || m.subject === "Urdu") return hasLanguageQuiz(className, m.subject);
    if (m.subject === "Social Science")
      return ["Class 7", "Class 8", "Class 9", "Class 10"].includes(className);
    return true;
  });
}

/** Daily Challenge subjects of a stream ("Class 11 Science", "Class 12 Arts") or a class */
export function streamSubjects(choice: string): string[] {
  const m = choice.match(/^(Class \d+) (Science|Arts)$/);
  if (!m) return quizSubjectsFor(choice).map((s) => s.subject);
  const pick =
    m[2] === "Science"
      ? ["English", "Mathematics", "Physics", "Chemistry", "Biology"]
      : ["English", "Education", "Political Science"];
  return quizSubjectsFor(m[1])
    .map((s) => s.subject)
    .filter((s) => pick.includes(s));
}

/** The class of a Daily Challenge choice: "Class 11 Science" -> "Class 11" */
export const baseClass = (choice: string) => (choice.match(/^Class \d+/) || [choice])[0];
