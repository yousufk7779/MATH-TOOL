/**
 * Search (Class 7–12): finds chapters, topics and questions by their names and first lines, from the
 * small search list made by scripts/build-content.ts (assets/content/search_index.jgz, ~0.5 MB).
 * The list is read once, the first time Search opens; every search after that is instant.
 * Case, Urdu vowel marks (zer, zabar, pesh…) and Arabic/Urdu letter forms are ignored.
 */
import AsyncStorage from "@react-native-async-storage/async-storage";
import { SEARCH_INDEX } from "@/data/contentAssets";
import { readCompressedAsset } from "@/data/contentStore";

export interface SearchChapter {
  id: string;
  name: string;
  cls: string;
  subject: string;
}
export interface SearchCard {
  chapter: SearchChapter;
  section: "overview" | "exercises";
  sub: string;
  cid: number;
  title: string;
  text: string;
}

interface Index {
  chapters: SearchChapter[];
  chapterKeys: string[];
  cards: SearchCard[];
  cardKeys: string[];
  titleKeys: string[];
}

/** Text in a form where small differences don't stop a match */
export function normalise(t: string): string {
  return (t || "")
    .toLowerCase()
    .replace(/[ؐ-ًؚ-ٰٟۖ-ۭ]/g, "") // Urdu/Arabic marks
    .replace(/[يى]/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/[ةۃ]/g, "ہ")
    .replace(/[àáâä]/g, "a")
    .replace(/[èéêë]/g, "e")
    .replace(/[ìíîï]/g, "i")
    .replace(/[òóôö]/g, "o")
    .replace(/[ùúûü]/g, "u")
    .replace(/[’‘`']/g, "")
    .replace(/[^a-z0-9؀-ۿݐ-ݿÀ-ɏ]+/g, " ")
    .trim();
}

let index: Index | null = null;
let loading: Promise<Index> | null = null;

export function loadSearchIndex(): Promise<Index> {
  if (index) return Promise.resolve(index);
  if (!loading) {
    loading = readCompressedAsset(SEARCH_INDEX)
      .then((raw) => {
        const d = JSON.parse(raw) as {
          ch: string[][];
          sub: string[];
          r: string;
        };
        const chapters = d.ch.map(([id, name, cls, subject]) => ({
          id,
          name,
          cls,
          subject,
        }));
        const cards: SearchCard[] = [];
        for (const line of d.r.split("\n")) {
          const [ch, sec, sub, cid, title, text] = line.split("|");
          const chapter = chapters[Number(ch)];
          if (!chapter) continue;
          cards.push({
            chapter,
            section: sec === "1" ? "exercises" : "overview",
            sub: d.sub[Number(sub)] || "",
            cid: Number(cid),
            title: title || "",
            text: text || "",
          });
        }
        index = {
          chapters,
          chapterKeys: chapters.map((c) => " " + normalise(c.name) + " "),
          cards,
          cardKeys: cards.map(
            (c) => " " + normalise(c.title + " " + c.text) + " ",
          ),
          titleKeys: cards.map((c) => " " + normalise(c.title) + " "),
        };
        return index;
      })
      .catch((e) => {
        loading = null;
        throw e;
      });
  }
  return loading;
}

export interface SearchResult {
  chapters: SearchChapter[];
  cards: SearchCard[];
  total: number;
}

/** All words must match; whole-word and title matches come first. cls: "All" or "Class 9" … */
export function searchIndex(
  idx: Index,
  query: string,
  cls = "All",
  limit = 60,
): SearchResult {
  const words = normalise(query).split(" ").filter(Boolean);
  if (!words.length) return { chapters: [], cards: [], total: 0 };
  const inClass = (c: SearchChapter) => cls === "All" || c.cls === cls;
  const scoreOf = (key: string, title?: string) => {
    let s = 0;
    for (const w of words) {
      if (!key.includes(w)) return -1;
      s += key.includes(" " + w + " ") ? 3 : key.includes(" " + w) ? 2 : 1;
      if (title && title.includes(w)) s += 2;
    }
    return s;
  };

  const chapters = idx.chapters
    .map((c, i) => ({ c, s: inClass(c) ? scoreOf(idx.chapterKeys[i]) : -1 }))
    .filter((x) => x.s >= 0)
    .sort((a, b) => b.s - a.s)
    .slice(0, 8)
    .map((x) => x.c);

  const hits: { i: number; s: number }[] = [];
  idx.cards.forEach((card, i) => {
    if (!inClass(card.chapter)) return;
    const s = scoreOf(idx.cardKeys[i], idx.titleKeys[i]);
    if (s >= 0) hits.push({ i, s });
  });
  hits.sort((a, b) => b.s - a.s || a.i - b.i);
  return {
    chapters,
    cards: hits.slice(0, limit).map((h) => idx.cards[h.i]),
    total: hits.length,
  };
}

// ---- recent searches -----------------------------------------------------------------------
const RECENT_KEY = "@jiguu_recent_search_v1";
export async function getRecentSearches(): Promise<string[]> {
  try {
    return JSON.parse((await AsyncStorage.getItem(RECENT_KEY)) || "[]");
  } catch {
    return [];
  }
}
export async function addRecentSearch(q: string): Promise<string[]> {
  const t = q.trim();
  if (t.length < 2) return getRecentSearches();
  const list = [
    t,
    ...(await getRecentSearches()).filter(
      (x) => x.toLowerCase() !== t.toLowerCase(),
    ),
  ].slice(0, 8);
  try {
    await AsyncStorage.setItem(RECENT_KEY, JSON.stringify(list));
  } catch {
    // not saved; search still works
  }
  return list;
}
