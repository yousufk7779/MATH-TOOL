// Class 8 Urdu (JKBOSE — بہارستانِ اردو، اُردو کی آٹھویں کتاب)
// Single source of truth for the Class 8 Urdu buttons: category, number, Urdu title, book page and colour.
// Order, titles, نثر / نظم labels and lesson numbers follow the book's contents page (فہرست, pp. 3–4). Numbers are the
// book's own lesson numbers in both lists, so "سبق ۷" in the app is lesson 7 in the book.
// Lesson 4 is printed "لغت" in the contents (misprint); its own page (p. 21) is headed "نعت", used here.
// Lesson 22 has no label in the contents; it is a play, so it sits with the prose (as in Class 9 Urdu).

import type { Chapter } from "./chapters";

export type C8UrduCategory = "Prose" | "Nazms";

export interface C8UrduEntry {
  id: string;
  number: number;
  name: string;
  category: C8UrduCategory;
  /** صنف */
  genre: string;
  /** page in the textbook where the lesson starts */
  page: number;
  gradient: [string, string];
}

export const C8_URDU: C8UrduEntry[] = [
  // حصۂ نثر
  { id: "c8-urdu-2", number: 2, name: "کاہلی", category: "Prose", genre: "نثر", page: 11, gradient: ["#00C6FF", "#0072FF"] },
  { id: "c8-urdu-3", number: 3, name: "لل دید", category: "Prose", genre: "نثر", page: 16, gradient: ["#F39C12", "#D35400"] },
  { id: "c8-urdu-5", number: 5, name: "اُستاد کا احترام", category: "Prose", genre: "نثر", page: 25, gradient: ["#00B09B", "#96C93D"] },
  { id: "c8-urdu-6", number: 6, name: "نوبل انعام کی کہانی", category: "Prose", genre: "نثر", page: 30, gradient: ["#FF8A65", "#FF3D00"] },
  { id: "c8-urdu-8", number: 8, name: "گیہوں کا دانہ", category: "Prose", genre: "نثر", page: 42, gradient: ["#FDC830", "#F37335"] },
  { id: "c8-urdu-9", number: 9, name: "جابر بن حیّان", category: "Prose", genre: "نثر", page: 48, gradient: ["#1DE9B6", "#11998E"] },
  { id: "c8-urdu-11", number: 11, name: "سگریٹ نوشی کی تباہ کاریاں", category: "Prose", genre: "نثر", page: 59, gradient: ["#FF416C", "#FF4B2B"] },
  { id: "c8-urdu-12", number: 12, name: "آزمائش شرط ہے", category: "Prose", genre: "نثر", page: 65, gradient: ["#4FACFE", "#00F2FE"] },
  { id: "c8-urdu-14", number: 14, name: "چند خلا باز خواتین", category: "Prose", genre: "نثر", page: 75, gradient: ["#E879F9", "#9733EE"] },
  { id: "c8-urdu-15", number: 15, name: "گوتم بُدھ", category: "Prose", genre: "نثر", page: 83, gradient: ["#F7971E", "#FFD200"] },
  { id: "c8-urdu-17", number: 17, name: "زعفران", category: "Prose", genre: "نثر", page: 95, gradient: ["#C084FC", "#6D28D9"] },
  { id: "c8-urdu-18", number: 18, name: "کمپیوٹر کا ارتقائی سفر", category: "Prose", genre: "نثر", page: 100, gradient: ["#1FA2FF", "#12D8FA"] },
  { id: "c8-urdu-20", number: 20, name: "اُف! یہ ماحولیاتی آلودگی!", category: "Prose", genre: "نثر", page: 115, gradient: ["#43CEA2", "#185A9D"] },
  { id: "c8-urdu-21", number: 21, name: "راجا جامبھولوچن", category: "Prose", genre: "نثر", page: 125, gradient: ["#FF7A85", "#FFC371"] },
  { id: "c8-urdu-22", number: 22, name: "پولیتھین جِن", category: "Prose", genre: "ڈراما", page: 130, gradient: ["#00F260", "#0575E6"] },
  // حصۂ نظم
  { id: "c8-urdu-1", number: 1, name: "حمد", category: "Nazms", genre: "نظم", page: 7, gradient: ["#2ECC8F", "#0B6E4F"] },
  { id: "c8-urdu-4", number: 4, name: "نعت", category: "Nazms", genre: "نظم", page: 21, gradient: ["#EC008C", "#FC6767"] },
  { id: "c8-urdu-7", number: 7, name: "سیتا جی کی آہ و زاری", category: "Nazms", genre: "نظم", page: 37, gradient: ["#E040FB", "#7B1FA2"] },
  { id: "c8-urdu-10", number: 10, name: "خاکِ وطن", category: "Nazms", genre: "نظم", page: 55, gradient: ["#56CCF2", "#2F80ED"] },
  { id: "c8-urdu-13", number: 13, name: "ایک لڑکی", category: "Nazms", genre: "نظم", page: 70, gradient: ["#F953C6", "#B91D73"] },
  { id: "c8-urdu-16", number: 16, name: "ہماری تاریخ", category: "Nazms", genre: "نظم", page: 90, gradient: ["#FF9966", "#FF5E62"] },
  { id: "c8-urdu-19", number: 19, name: "میرا وطن", category: "Nazms", genre: "نظم", page: 110, gradient: ["#F2994A", "#F2C94C"] },
];

/** Chapter lists per category, in the shape ChapterListScreen expects (otherSubjectsData["Class 8 Urdu"]). */
export function c8UrduTopics(): Record<string, Chapter[]> {
  const out: Record<string, Chapter[]> = {};
  for (const e of C8_URDU) {
    (out[e.category] ||= []).push({ id: e.id, number: e.number, name: e.name, color: e.gradient[0] });
  }
  return out;
}

export const C8_URDU_GRADIENTS: Record<string, string[]> = Object.fromEntries(
  C8_URDU.map((e) => [e.id, e.gradient]),
);
