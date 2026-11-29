// Class 8 English (JKBOSE)
// Single source of truth for the Class 8 English buttons: category, number, title and colour.
// Units, order and numbers follow the owner's JKBOSE Class 8 English question bank (22 units, numbered within each part).

import type { Chapter } from "./chapters";

export type C8EnglishCategory = "Prose" | "Poetry" | "Short Stories" | "Play";

export interface C8EnglishEntry {
  id: string;
  number: number;
  name: string;
  category: C8EnglishCategory;
  /** Two-stop gradient in the Class Selector button style; [0] is also the chapter accent colour. */
  gradient: [string, string];
}

export const C8_ENGLISH: C8EnglishEntry[] = [
  // Prose
  { id: "c8-eng-p1", number: 1, name: "How Teachers Learn", category: "Prose", gradient: ["#FF4DB8", "#FC6767"] },
  { id: "c8-eng-p2", number: 2, name: "Life", category: "Prose", gradient: ["#00C6FF", "#0072FF"] },
  { id: "c8-eng-p3", number: 3, name: "Global Warming: A Catastrophe in the Making", category: "Prose", gradient: ["#F39C12", "#D35400"] },
  { id: "c8-eng-p4", number: 4, name: "For God’s Sake Hold Thy Tongue", category: "Prose", gradient: ["#14CDB5", "#96C93D"] },
  { id: "c8-eng-p5", number: 5, name: "Polo – The King of Games", category: "Prose", gradient: ["#FF8A65", "#FF3D00"] },
  { id: "c8-eng-p6", number: 6, name: "Julius Caesar", category: "Prose", gradient: ["#E040FB", "#7B1FA2"] },
  { id: "c8-eng-p7", number: 7, name: "Polythene: A Disaster", category: "Prose", gradient: ["#FDC830", "#F37335"] },
  // Poetry
  { id: "c8-eng-po1", number: 1, name: "A Nation’s Strength", category: "Poetry", gradient: ["#2ECC8F", "#0B6E4F"] },
  { id: "c8-eng-po2", number: 2, name: "Porus and His Elephant", category: "Poetry", gradient: ["#FF5C7F", "#FF4B2B"] },
  { id: "c8-eng-po3", number: 3, name: "The Bangle Sellers", category: "Poetry", gradient: ["#8E9BFF", "#4776E6"] },
  { id: "c8-eng-po4", number: 4, name: "Prayer for Strength", category: "Poetry", gradient: ["#F7971E", "#FFD200"] },
  { id: "c8-eng-po5", number: 5, name: "The Brook", category: "Poetry", gradient: ["#00F260", "#0575E6"] },
  { id: "c8-eng-po6", number: 6, name: "Mercy", category: "Poetry", gradient: ["#FC6B9B", "#3F5EFB"] },
  { id: "c8-eng-po7", number: 7, name: "Wrinkles", category: "Poetry", gradient: ["#FF7A85", "#FFC371"] },
  { id: "c8-eng-po8", number: 8, name: "Meeting Poets", category: "Poetry", gradient: ["#43CEA2", "#185A9D"] },
  { id: "c8-eng-po9", number: 9, name: "Stars Speak to Man", category: "Poetry", gradient: ["#E879F9", "#9733EE"] },
  { id: "c8-eng-po10", number: 10, name: "Summer and Winter", category: "Poetry", gradient: ["#F953C6", "#B91D73"] },
  // Short Stories
  { id: "c8-eng-s1", number: 1, name: "The Unthankful Man", category: "Short Stories", gradient: ["#1FA2FF", "#12D8FA"] },
  { id: "c8-eng-s2", number: 2, name: "Achilles", category: "Short Stories", gradient: ["#FF9966", "#FF5E62"] },
  { id: "c8-eng-s3", number: 3, name: "Colours of Rainbow", category: "Short Stories", gradient: ["#FF4FA3", "#7928CA"] },
  { id: "c8-eng-s4", number: 4, name: "Rustam and Sohrab", category: "Short Stories", gradient: ["#C084FC", "#6D28D9"] },
  // Play
  { id: "c8-eng-pl1", number: 1, name: "A Strange Trial", category: "Play", gradient: ["#56CCF2", "#2F80ED"] },
];

/** Chapter lists per category, in the shape ChapterListScreen expects (otherSubjectsData["Class 8 English"]). */
export function c8EnglishTopics(): Record<string, Chapter[]> {
  const topics: Record<string, Chapter[]> = {};
  for (const e of C8_ENGLISH) {
    (topics[e.category] ||= []).push({ id: e.id, number: e.number, name: e.name, color: e.gradient[0] });
  }
  return topics;
}

export const C8_ENGLISH_GRADIENTS: Record<string, string[]> = Object.fromEntries(
  C8_ENGLISH.map((e) => [e.id, e.gradient]),
);
