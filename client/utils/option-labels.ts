/**
 * MCQ options may carry their own letters: "(A) Oxygen" (quiz banks), "A):   Oxygen" (chapter MCQs) or
 * "الف)   …" (Urdu). The quiz shows the letter in its own badge, so those are dropped — but only when every
 * option starts with its own letter in order (A, B, C, D). Options such as "(a)-(2), (b)-(4)" (Match the
 * list) or "(A) is true, but (R) is false" (Assertion–Reason) start with a letter that is part of the
 * answer, so they are left as they are.
 */
const LETTERS = [
  ["a", "الف"],
  ["b", "ب"],
  ["c", "ج"],
  ["d", "د"],
];
const LABEL = /^\s*(?:\(\s*([A-Da-d])\s*\)|([A-Da-d])\s*[).]|(الف|ب|ج|د)\s*\))\s*:?\s*/;

export function stripOptionLabels(options: string[]): string[] {
  if (!options.length) return options;
  const labelled = options.every((o, i) => {
    const m = (o || "").match(LABEL);
    if (!m) return false;
    const letter = (m[1] || m[2] || m[3] || "").toLowerCase();
    return !!LETTERS[i] && LETTERS[i].includes(letter);
  });
  return labelled ? options.map((o) => o.replace(LABEL, "")) : options;
}
