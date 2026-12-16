/**
 * NEW DESIGN: the reused old screens (My Progress, My Mistakes, Exam, Quiz) colour each subject from
 * SUBJECT_THEME (utils/quizSubjects.ts), where Social Science and Political Science are purple.
 * While the new design is on, SUBJECT_THEME's colours are swapped for the new design's subject colours
 * (theme.ts SUBJECT_BY_NAME, no purple); switching back to the old design puts the old colours back.
 * No old file changes: the swap follows the saved design setting.
 */
import { SUBJECT_THEME } from "@/utils/quizSubjects";
import { SUBJECT_BY_NAME } from "@/new-design/theme";
import { designStore } from "@/new-design/prefs";

const OLD: Record<string, string[]> = Object.fromEntries(
  Object.entries(SUBJECT_THEME).map(([k, v]) => [k, v.colors]),
);

function apply(on: boolean) {
  for (const k of Object.keys(SUBJECT_THEME)) {
    const next = on ? SUBJECT_BY_NAME[k] || OLD[k] : OLD[k];
    // replace the array (never change it: old arrays are shared with other screens)
    if (SUBJECT_THEME[k].colors !== next) SUBJECT_THEME[k].colors = next;
  }
}

// runs before React re-renders on a design change (this listener is added first, at start-up)
designStore.subscribe(() => apply(designStore.get() === "new"));
apply(designStore.get() === "new");
