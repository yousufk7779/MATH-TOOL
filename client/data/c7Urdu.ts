// Class 7 Urdu (JKBOSE — بہارستانِ اردو، اُردو کی ساتویں کتاب)
// Single source of truth for the Class 7 Urdu buttons: category, number, Urdu title, book page and colour.
// Titles, نثر / نظم labels and lesson numbers follow the book's contents page (فہرست, pp. 3–4). Numbers are the book's
// own lesson numbers in both lists, so "سبق ۷" in the app is lesson 7 in the book. Only finished lessons are listed.

import type { Chapter } from "./chapters";

export type C7UrduCategory = "Prose" | "Nazms";

export interface C7UrduEntry {
  id: string;
  number: number;
  name: string;
  category: C7UrduCategory;
  /** صنف */
  genre: string;
  /** page in the textbook where the lesson starts */
  page: number;
  gradient: [string, string];
}

export const C7_URDU: C7UrduEntry[] = [
  // حصۂ نثر
  { id: "c7-urdu-2", number: 2, name: "ماحولیاتی توازن: کیوں اور کیسے؟", category: "Prose", genre: "نثر", page: 11, gradient: ["#00C6FF", "#0072FF"] },
  { id: "c7-urdu-3", number: 3, name: "اخلاقِ نبوی ﷺ", category: "Prose", genre: "نثر", page: 20, gradient: ["#F39C12", "#D35400"] },
  { id: "c7-urdu-5", number: 5, name: "بھلے اور بُرے کی پہچان", category: "Prose", genre: "نثر", page: 33, gradient: ["#2ED3B7", "#0B7A75"] },
  { id: "c7-urdu-6", number: 6, name: "شری رام چندر جی", category: "Prose", genre: "نثر", page: 37, gradient: ["#FF8A65", "#FF3D00"] },
  { id: "c7-urdu-8", number: 8, name: "شاہِ ہمدانؒ", category: "Prose", genre: "نثر", page: 47, gradient: ["#FDC830", "#F37335"] },
  { id: "c7-urdu-9", number: 9, name: "ڈاک کا انوکھا ٹکٹ", category: "Prose", genre: "نثر", page: 52, gradient: ["#1DE9B6", "#11998E"] },
  { id: "c7-urdu-11", number: 11, name: "تین کہانیاں", category: "Prose", genre: "نثر", page: 63, gradient: ["#8E9BFF", "#4776E6"] },
  { id: "c7-urdu-12", number: 12, name: "سرینگر سے کرگل تک", category: "Prose", genre: "نثر", page: 68, gradient: ["#4FACFE", "#0072FF"] },
  { id: "c7-urdu-13", number: 13, name: "نیوٹن کا کارنامہ", category: "Prose", genre: "نثر", page: 77, gradient: ["#FF7A85", "#FFC371"] },
  { id: "c7-urdu-14", number: 14, name: "بُرزہ ہامہ کی تاریخی اہمیت", category: "Prose", genre: "نثر", page: 85, gradient: ["#F7971E", "#FFD200"] },
  { id: "c7-urdu-16", number: 16, name: "سائنس اور جنگ", category: "Prose", genre: "نثر", page: 96, gradient: ["#FF7675", "#C0392B"] },
  { id: "c7-urdu-17", number: 17, name: "کشمیر کے دلکش باغات", category: "Prose", genre: "نثر", page: 101, gradient: ["#A3E635", "#3F8F29"] },
  { id: "c7-urdu-19", number: 19, name: "اولمپک کھیل", category: "Prose", genre: "نثر", page: 116, gradient: ["#38BDF8", "#1E40AF"] },
  // حصۂ نظم
  { id: "c7-urdu-1", number: 1, name: "ترانۂ وحدت", category: "Nazms", genre: "نظم", page: 7, gradient: ["#2ECC8F", "#0B6E4F"] },
  { id: "c7-urdu-4", number: 4, name: "نعت", category: "Nazms", genre: "نظم", page: 29, gradient: ["#FF4DA6", "#FC6767"] },
  { id: "c7-urdu-7", number: 7, name: "قلم", category: "Nazms", genre: "نظم", page: 42, gradient: ["#E040FB", "#7B1FA2"] },
  { id: "c7-urdu-10", number: 10, name: "شُکر گزاری", category: "Nazms", genre: "نظم", page: 58, gradient: ["#FF6FA5", "#FF4B7D"] },
  { id: "c7-urdu-15", number: 15, name: "ہمارا وطن", category: "Nazms", genre: "نظم", page: 92, gradient: ["#56CCF2", "#2F80ED"] },
  { id: "c7-urdu-18", number: 18, name: "آدمی نامہ", category: "Nazms", genre: "نظم", page: 112, gradient: ["#F472B6", "#9D174D"] },
];

/** Topic key of the single Class 7 Urdu chapter list (every lesson and poem on one screen) */
export const C7_URDU_TOPIC = "Lessons";

/**
 * The chapter list in the shape ChapterListScreen expects (otherSubjectsData["Class 7 Urdu"]): one list of
 * all lessons and poems in the book's order (سبق ۱، ۲، ۳ …), so young students see them in serial order
 * instead of split into نثر / نظم.
 */
export function c7UrduTopics(): Record<string, Chapter[]> {
  return {
    [C7_URDU_TOPIC]: [...C7_URDU]
      .sort((a, b) => a.number - b.number)
      .map((e) => ({ id: e.id, number: e.number, name: e.name, color: e.gradient[0] })),
  };
}

export const C7_URDU_GRADIENTS: Record<string, string[]> = Object.fromEntries(
  C7_URDU.map((e) => [e.id, e.gradient]),
);
