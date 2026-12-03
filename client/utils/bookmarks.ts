/**
 * ⭐ My Important: cards (topics and questions) the student starred in any chapter, Class 7–12.
 * Stored on this phone only (AsyncStorage). A bookmark remembers where the card is (chapter, tab,
 * sub-tab, card number and title), so the list can open the chapter right at that card.
 */
import AsyncStorage from "@react-native-async-storage/async-storage";
import { classOfChapter, subjectOfChapter } from "@/utils/mistake-book";

const KEY = "@jiguu_bookmarks_v1";
const MAX = 500;

export interface Bookmark {
  key: string;
  chapterId: string;
  chapterName: string;
  cls: string;
  subject: string;
  /** "overview" or "exercises" */
  section: string;
  /** exercise sub-tab id ("" for the overview) */
  sub: string;
  /** tab name shown in the list, e.g. "Q & A" */
  tabLabel: string;
  /** card number on that page, and its title (used to find it again) */
  cid: number;
  title: string;
  snippet: string;
  at: number;
}

let cache: Bookmark[] | null = null;
const listeners = new Set<() => void>();

async function load(): Promise<Bookmark[]> {
  if (cache) return cache;
  try {
    const raw = await AsyncStorage.getItem(KEY);
    cache = raw ? JSON.parse(raw) : [];
  } catch {
    cache = [];
  }
  return cache!;
}
async function save(list: Bookmark[]) {
  cache = list;
  listeners.forEach((l) => l());
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    // storage unavailable: kept for this session
  }
}
export const onBookmarksChange = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};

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

const keyOf = (
  b: Pick<Bookmark, "chapterId" | "section" | "sub" | "cid" | "title">,
) => `${b.chapterId}|${b.section}|${b.sub}|${b.cid}|${b.title}`;

export async function getBookmarks(cls?: string): Promise<Bookmark[]> {
  const all = await load();
  return cls ? all.filter((b) => b.cls === cls) : all;
}

/** Card numbers starred on one page (chapter + tab + sub-tab) */
export async function pageBookmarks(
  chapterId: string,
  section: string,
  sub: string,
): Promise<number[]> {
  return (await load())
    .filter(
      (b) =>
        b.chapterId === chapterId && b.section === section && b.sub === sub,
    )
    .map((b) => b.cid);
}

/** Star or un-star a card. Returns true when it is now starred. */
export async function toggleBookmark(
  b: Omit<Bookmark, "key" | "at" | "cls" | "subject">,
): Promise<boolean> {
  const list = [...(await load())];
  const key = keyOf(b);
  const i = list.findIndex((x) => x.key === key);
  if (i >= 0) {
    list.splice(i, 1);
    await save(list);
    return false;
  }
  list.unshift({
    ...b,
    key,
    cls: chapterClass(b.chapterId),
    subject: chapterSubject(b.chapterId),
    at: Date.now(),
  });
  await save(list.slice(0, MAX));
  return true;
}

export async function removeBookmark(key: string): Promise<void> {
  await save((await load()).filter((b) => b.key !== key));
}
