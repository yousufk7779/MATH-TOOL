/**
 * Which class and subject a chapter belongs to, from its id (e.g. "c9-sci-bio-2", "sst-his-c9-1",
 * "ch5", "c12-pol-3"). Plain functions with no app imports: the content build script uses them too.
 */
/** Class of a chapter (Class 7–12) */
export function classOfChapter(id: string): string | null {
  if (/^c11-/.test(id)) return "Class 11";
  if (/^c12-/.test(id)) return "Class 12";
  if (/^c7-/.test(id)) return "Class 7";
  if (/^c8-/.test(id)) return "Class 8";
  if (/^c9-|-c9-/.test(id)) return "Class 9";
  return "Class 10";
}
/** Quiz subject of a chapter, matching the Quiz menu (Class 11–12: Botany and Zoology are Biology) */
export function subjectOfChapter(id: string): string {
  if (/^c1[12]-/.test(id)) {
    if (/-phy-/.test(id)) return "Physics";
    if (/-chem-/.test(id)) return "Chemistry";
    if (/-(bot|zoo)-/.test(id)) return "Biology";
    if (/-math-/.test(id)) return "Mathematics";
    if (/-edu-/.test(id)) return "Education";
    if (/-pol-/.test(id)) return "Political Science";
    return "English";
  }
  if (/urdu/.test(id)) return "Urdu";
  if (/eng/.test(id)) return "English";
  if (/math|^ch\d/.test(id)) return "Mathematics";
  if (/sst|his|geo|civ|eco/.test(id)) return "Social Science";
  return "Science";
}

/** Class of any chapter, Class 7–12 */
export function chapterClass(id: string): string {
  if (/^c11-/.test(id)) return "Class 11";
  if (/^c12-/.test(id)) return "Class 12";
  return classOfChapter(id) || "Class 10";
}
/** Subject name of any chapter, for grouping the list */
export function chapterSubject(id: string): string {
  if (/^c1[12]-/.test(id)) {
    if (/-phy-/.test(id)) return "Physics";
    if (/-chem-/.test(id)) return "Chemistry";
    if (/-bot-/.test(id)) return "Botany";
    if (/-zoo-/.test(id)) return "Zoology";
    if (/-math-/.test(id)) return "Mathematics";
    if (/-eng-/.test(id)) return "English";
    if (/-edu-/.test(id)) return "Education";
    if (/-pol-/.test(id)) return "Political Science";
  }
  return subjectOfChapter(id);
}
