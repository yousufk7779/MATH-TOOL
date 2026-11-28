// Class 10 Urdu (JKBOSE — بہارستانِ اردو، دسویں جماعت)
// Single source of truth for the Class 10 Urdu buttons: category, number, Urdu title, book page and colour.
// Order and titles follow the book's contents page (ترتیب, pp. 3–4); the 2026 JKBOSE Class X Urdu syllabus
// lists the same lessons and has one annual paper (no Term I / Term II split), so there is no `term` here.

import type { Chapter } from "./chapters";

export type C10UrduCategory =
  | "Prose"
  | "Ghazals"
  | "Qasida, Naat & Marsiya"
  | "Nazms, Rubaiyat & Qita"
  | "Grammar & Writing";

export interface C10UrduEntry {
  id: string;
  number: number;
  /** Urdu title exactly as printed in the book */
  name: string;
  category: C10UrduCategory;
  /** صنف as printed in the book's contents table */
  genre: string;
  /** First book page (book page = PDF page); 0 = built from the syllabus */
  page: number;
  /** Two-stop gradient; [0] is also the chapter accent colour (kept light for readability on the dark theme). */
  gradient: [string, string];
}

export const C10_URDU: C10UrduEntry[] = [
  // حصۂ نثر — داستان، ناول، افسانہ، خاکہ، انشائیہ
  { id: "c10-urdu-p1", number: 1, name: "سیر چوتھے درویش کی", category: "Prose", genre: "داستان", page: 7, gradient: ["#2ECC8F", "#0B6E4F"] },
  { id: "c10-urdu-p2", number: 2, name: "اور مزاج دار لُٹ گئی", category: "Prose", genre: "ناول", page: 25, gradient: ["#00C6FF", "#0072FF"] },
  { id: "c10-urdu-p3", number: 3, name: "عبرت", category: "Prose", genre: "افسانہ", page: 40, gradient: ["#F39C12", "#D35400"] },
  { id: "c10-urdu-p4", number: 4, name: "آسمان پھول اور لہو", category: "Prose", genre: "افسانہ", page: 54, gradient: ["#EC008C", "#FC6767"] },
  { id: "c10-urdu-p5", number: 5, name: "حالیؔ", category: "Prose", genre: "خاکہ", page: 65, gradient: ["#00B09B", "#96C93D"] },
  { id: "c10-urdu-p6", number: 6, name: "خوشامد", category: "Prose", genre: "انشائیہ", page: 81, gradient: ["#FF8A65", "#FF3D00"] },
  // غزلیات — titled by poet, as in the book
  { id: "c10-urdu-gz1", number: 1, name: "میر تقی میرؔ", category: "Ghazals", genre: "غزل", page: 91, gradient: ["#4FACFE", "#00F2FE"] },
  { id: "c10-urdu-gz2", number: 2, name: "خواجہ حیدر علی آتشؔ", category: "Ghazals", genre: "غزل", page: 96, gradient: ["#F7971E", "#FFD200"] },
  { id: "c10-urdu-gz3", number: 3, name: "مرزا اسد اللہ خان غالبؔ", category: "Ghazals", genre: "غزل", page: 99, gradient: ["#00F260", "#0575E6"] },
  { id: "c10-urdu-gz4", number: 4, name: "شادؔ عظیم آبادی", category: "Ghazals", genre: "غزل", page: 104, gradient: ["#FC466B", "#3F5EFB"] },
  { id: "c10-urdu-gz5", number: 5, name: "فانیؔ بدایونی", category: "Ghazals", genre: "غزل", page: 107, gradient: ["#FF5F6D", "#FFC371"] },
  { id: "c10-urdu-gz6", number: 6, name: "عرشؔ صہبائی", category: "Ghazals", genre: "غزل", page: 112, gradient: ["#DA22FF", "#9733EE"] },
  { id: "c10-urdu-gz7", number: 7, name: "اکبرؔ جے پوری", category: "Ghazals", genre: "غزل", page: 116, gradient: ["#1FA2FF", "#12D8FA"] },
  { id: "c10-urdu-gz8", number: 8, name: "ہمدمؔ کاشمیری", category: "Ghazals", genre: "غزل", page: 119, gradient: ["#FF9966", "#FF5E62"] },
  { id: "c10-urdu-gz9", number: 9, name: "شبیبؔ رضوی", category: "Ghazals", genre: "غزل", page: 123, gradient: ["#43CEA2", "#185A9D"] },
  // قصیدہ، نعت، مرثیہ
  { id: "c10-urdu-qs1", number: 1, name: "قصیدہ شہر آشوب", category: "Qasida, Naat & Marsiya", genre: "قصیدہ", page: 128, gradient: ["#F953C6", "#B91D73"] },
  { id: "c10-urdu-nt1", number: 2, name: "بنی نوع انسان کا غم خوار آیا", category: "Qasida, Naat & Marsiya", genre: "نعت", page: 135, gradient: ["#2ECC8F", "#0B6E4F"] },
  { id: "c10-urdu-mr1", number: 3, name: "حضرت علی اصغرؓ کے لئے پانی مانگنا", category: "Qasida, Naat & Marsiya", genre: "مرثیہ", page: 140, gradient: ["#56CCF2", "#2F80ED"] },
  // نظمیں، رباعیات، قطعہ
  { id: "c10-urdu-nz1", number: 1, name: "مفلسی", category: "Nazms, Rubaiyat & Qita", genre: "نظم", page: 150, gradient: ["#A855F7", "#6D28D9"] },
  { id: "c10-urdu-nz2", number: 2, name: "رامائن کا ایک سین", category: "Nazms, Rubaiyat & Qita", genre: "نظم", page: 155, gradient: ["#FDC830", "#F37335"] },
  { id: "c10-urdu-nz3", number: 3, name: "اولوالعزمی", category: "Nazms, Rubaiyat & Qita", genre: "نظم", page: 163, gradient: ["#11998E", "#38EF7D"] },
  { id: "c10-urdu-nz4", number: 4, name: "جگنو", category: "Nazms, Rubaiyat & Qita", genre: "نظم", page: 168, gradient: ["#FF416C", "#FF4B2B"] },
  { id: "c10-urdu-nz5", number: 5, name: "شکستِ انتظار", category: "Nazms, Rubaiyat & Qita", genre: "نظم", page: 175, gradient: ["#E040FB", "#7B1FA2"] },
  { id: "c10-urdu-rb1", number: 6, name: "رباعیات: میر ببر علی انیسؔ", category: "Nazms, Rubaiyat & Qita", genre: "رباعی", page: 180, gradient: ["#FF512F", "#DD2476"] },
  { id: "c10-urdu-rb2", number: 7, name: "رباعیات: جگت موہن لال رواںؔ", category: "Nazms, Rubaiyat & Qita", genre: "رباعی", page: 184, gradient: ["#00C6FF", "#0072FF"] },
  { id: "c10-urdu-qt1", number: 8, name: "نوکروں پر سخت گیری کرنے کا انجام (قطعہ)", category: "Nazms, Rubaiyat & Qita", genre: "قطعہ", page: 188, gradient: ["#F2994A", "#F2C94C"] },
  // قواعد اور تخلیقی کام — built from the 2026 syllabus (paper items 4–8 and 13–15)
  { id: "c10-urdu-g1", number: 1, name: "قواعد", category: "Grammar & Writing", genre: "قواعد", page: 0, gradient: ["#56CCF2", "#2F80ED"] },
  { id: "c10-urdu-g2", number: 2, name: "تخلیقی کام (خطوط، مضمون)", category: "Grammar & Writing", genre: "تخلیقی کام", page: 0, gradient: ["#F2994A", "#F2C94C"] },
];

/** Chapter lists per category, in the shape ChapterListScreen expects (otherSubjectsData["Class 10 Urdu"]). */
export function c10UrduTopics(): Record<string, Chapter[]> {
  const topics: Record<string, Chapter[]> = {};
  for (const e of C10_URDU) {
    (topics[e.category] ||= []).push({ id: e.id, number: e.number, name: e.name, color: e.gradient[0] });
  }
  return topics;
}

export const C10_URDU_GRADIENTS: Record<string, string[]> = Object.fromEntries(
  C10_URDU.map((e) => [e.id, e.gradient]),
);
