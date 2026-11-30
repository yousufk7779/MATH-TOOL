// Class 7 English (JKBOSE): two books — Melody (textbook) and Let's Read (supplementary reader)
// Single source of truth for both books' chapter buttons: book, number, title and colour.
// Numbers follow each book's contents page; a poem carries the number of the unit it belongs to.
// Only finished chapters are listed.

import type { Chapter } from "./chapters";

export type C7EnglishBook = "Melody" | "Let's Read";

export interface C7EnglishEntry {
  id: string;
  number: number;
  name: string;
  book: C7EnglishBook;
  /** Two-stop gradient in the Class Selector button style; [0] is also the chapter accent colour. */
  gradient: [string, string];
}

export const C7_ENGLISH: C7EnglishEntry[] = [
  // Book 1: Melody
  { id: "c7-eng-m1", number: 1, name: "Three Questions", book: "Melody", gradient: ["#FF4DB8", "#FC6767"] },
  { id: "c7-eng-m1p", number: 1, name: "The Squirrel (Poem)", book: "Melody", gradient: ["#00C6FF", "#0072FF"] },
  { id: "c7-eng-m2", number: 2, name: "A Gift of Chappals", book: "Melody", gradient: ["#F39C12", "#D35400"] },
  { id: "c7-eng-m2p", number: 2, name: "The Rebel (Poem)", book: "Melody", gradient: ["#14CDB5", "#96C93D"] },
  { id: "c7-eng-m3", number: 3, name: "Gopal and the Hilsa-fish", book: "Melody", gradient: ["#FF8A65", "#FF3D00"] },
  { id: "c7-eng-m3p", number: 3, name: "The Shed (Poem)", book: "Melody", gradient: ["#E040FB", "#7B1FA2"] },
  { id: "c7-eng-m4", number: 4, name: "The Ashes That Made Trees Bloom", book: "Melody", gradient: ["#FF6FA5", "#FF4B7D"] },
  { id: "c7-eng-m4p", number: 4, name: "Chivvy (Poem)", book: "Melody", gradient: ["#8E9BFF", "#4776E6"] },
  { id: "c7-eng-m5", number: 5, name: "Quality", book: "Melody", gradient: ["#FDC830", "#F37335"] },
  { id: "c7-eng-m5p", number: 5, name: "Trees (Poem)", book: "Melody", gradient: ["#2ECC8F", "#0B6E4F"] },
  { id: "c7-eng-m6", number: 6, name: "Expert Detectives", book: "Melody", gradient: ["#00C6FF", "#0072FF"] },
  { id: "c7-eng-m6p", number: 6, name: "Mystery of the Talking Fan (Poem)", book: "Melody", gradient: ["#FF8A65", "#FF3D00"] },
  { id: "c7-eng-m7", number: 7, name: "The Invention of Vita-Wonk", book: "Melody", gradient: ["#C084FC", "#6D28D9"] },
  { id: "c7-eng-m7p", number: 7, name: "Dad and the Cat and the Tree (Poem)", book: "Melody", gradient: ["#F39C12", "#D35400"] },
  { id: "c7-eng-m8a", number: 8, name: "Meadow Surprises (Poem)", book: "Melody", gradient: ["#AED581", "#558B2F"] },
  { id: "c7-eng-m8b", number: 8, name: "Garden Snake (Poem)", book: "Melody", gradient: ["#14CDB5", "#96C93D"] },
  { id: "c7-eng-m8c", number: 8, name: "The Pandemic (Poem)", book: "Melody", gradient: ["#B388FF", "#6A4BC9"] },
  // Book 2: Let's Read
  { id: "c7-eng-r1", number: 1, name: "The Tiny Teacher", book: "Let's Read", gradient: ["#00C6FF", "#0072FF"] },
  { id: "c7-eng-r2", number: 2, name: "Bringing Up Kari", book: "Let's Read", gradient: ["#F39C12", "#D35400"] },
  { id: "c7-eng-r3", number: 3, name: "Golu Grows a Nose", book: "Let's Read", gradient: ["#14CDB5", "#96C93D"] },
  { id: "c7-eng-r4", number: 4, name: "Chandni", book: "Let's Read", gradient: ["#FF6FA5", "#FF4B7D"] },
  { id: "c7-eng-r5", number: 5, name: "The Bear Story", book: "Let's Read", gradient: ["#FDC830", "#F37335"] },
  { id: "c7-eng-r6", number: 6, name: "A Tiger in the House", book: "Let's Read", gradient: ["#FF8A65", "#FF3D00"] },
  { id: "c7-eng-r7", number: 7, name: "An Alien Hand", book: "Let's Read", gradient: ["#8E9BFF", "#4776E6"] },
  { id: "c7-eng-r8", number: 8, name: "The Wrath of Heaven", book: "Let's Read", gradient: ["#2ECC8F", "#0B6E4F"] },
];

/** Chapter lists per book, in the shape ChapterListScreen expects (otherSubjectsData["Class 7 English"]). */
export function c7EnglishTopics(): Record<string, Chapter[]> {
  const topics: Record<string, Chapter[]> = {};
  for (const e of C7_ENGLISH) {
    (topics[e.book] ||= []).push({ id: e.id, number: e.number, name: e.name, color: e.gradient[0] });
  }
  return topics;
}

export const C7_ENGLISH_GRADIENTS: Record<string, string[]> = Object.fromEntries(
  C7_ENGLISH.map((e) => [e.id, e.gradient]),
);
