/**
 * Quiz subjects shared by the Quiz menu and the My Progress screen: order, labels, colours and emoji.
 * All local — no network.
 */
import { JiguuColors } from "@/constants/theme";
import { hasLanguageQuiz } from "@/utils/languageQuiz";

export const SUBJECT_THEME: Record<string, { colors: string[]; emoji: string }> = {
  Mathematics: { colors: JiguuColors.gradients.pink as string[], emoji: "🧮" },
  Science: { colors: JiguuColors.gradients.blue as string[], emoji: "🔬" },
  "Social Science": { colors: JiguuColors.gradients.purple as string[], emoji: "🌍" },
  English: { colors: JiguuColors.gradients.green as string[], emoji: "📖" },
  Urdu: { colors: JiguuColors.gradients.teal as string[], emoji: "✒️" },
};

/** Quiz menu, top to bottom */
export const QUIZ_MENU: { subject: string; label: string }[] = [
  { subject: "English", label: "English Quiz" },
  { subject: "Mathematics", label: "Maths Quiz" },
  { subject: "Urdu", label: "Urdu Quiz" },
  { subject: "Science", label: "Science Quiz" },
  { subject: "Social Science", label: "Social Science Quiz" },
];

/** The quiz subjects a class has, in menu order */
export function quizSubjectsFor(className: string): { subject: string; label: string }[] {
  return QUIZ_MENU.filter((m) => {
    if (m.subject === "English" || m.subject === "Urdu") return hasLanguageQuiz(className, m.subject);
    if (m.subject === "Social Science")
      return className === "Class 10" || className === "Class 9" || className === "Class 7";
    return true;
  });
}
