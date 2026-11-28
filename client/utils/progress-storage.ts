/**
 * My Progress — quiz performance kept only on this phone (AsyncStorage). No network, no accounts.
 *
 * One small record per finished quiz (~100 bytes): subject, class, score, total, date and the
 * chapters/areas of the questions answered wrong. The last 40 quizzes per class + subject are kept.
 */
import AsyncStorage from "@react-native-async-storage/async-storage";

export interface ProgressRecord {
  /** subject, e.g. "Urdu" */
  s: string;
  /** class, e.g. "Class 9" */
  c: string;
  /** score */
  sc: number;
  /** questions in the quiz */
  t: number;
  /** finished at (ms) */
  d: number;
  /** chapter / area of each wrong answer */
  w: string[];
}

export interface SubjectSummary {
  count: number;
  /** best score and its total */
  best: number;
  bestOf: number;
  /** average score of the last 5 quizzes, as a fraction 0..1 */
  avgLast5: number;
  /** last 5 vs the 5 before (needs 6+ quizzes) */
  trend: "up" | "down" | "flat" | null;
  perfect: number;
  /** chapters/areas most often answered wrong in the last 10 quizzes */
  weak: { label: string; count: number }[];
}

const KEY = "@jiguu_progress_v1";
const KEEP_PER_SUBJECT = 40;

export async function getProgress(): Promise<ProgressRecord[]> {
  try {
    const raw = await AsyncStorage.getItem(KEY);
    const list = raw ? JSON.parse(raw) : [];
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

/** Saves a finished quiz; returns the best score before this quiz (null if it is the first). */
export async function recordQuiz(rec: Omit<ProgressRecord, "d">): Promise<{ previousBest: number | null }> {
  const all = await getProgress();
  const same = all.filter((r) => r.c === rec.c && r.s === rec.s);
  const previousBest = same.length ? Math.max(...same.map((r) => r.sc)) : null;
  const next = [...all, { ...rec, d: Date.now() }];
  // keep only the newest KEEP_PER_SUBJECT records of this class + subject
  const mine = next.filter((r) => r.c === rec.c && r.s === rec.s);
  const drop = new Set(mine.slice(0, Math.max(0, mine.length - KEEP_PER_SUBJECT)));
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(next.filter((r) => !drop.has(r))));
  } catch {
    // storage full/unavailable: the quiz result still shows; progress just isn't saved
  }
  return { previousBest };
}

/** Deletes the saved progress of one class (e.g. a shared phone) */
export async function clearProgress(className: string): Promise<void> {
  const all = await getProgress();
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(all.filter((r) => r.c !== className)));
  } catch {
    // ignore
  }
}

export function summarize(records: ProgressRecord[], className: string, subject: string): SubjectSummary {
  const mine = records.filter((r) => r.c === className && r.s === subject).sort((a, b) => a.d - b.d);
  const pct = (r: ProgressRecord) => (r.t > 0 ? r.sc / r.t : 0);
  const avg = (rs: ProgressRecord[]) => (rs.length ? rs.reduce((a, r) => a + pct(r), 0) / rs.length : 0);

  const last5 = mine.slice(-5);
  const prev5 = mine.slice(-10, -5);
  let trend: SubjectSummary["trend"] = null;
  if (mine.length >= 6) {
    const diff = avg(last5) - avg(prev5);
    trend = diff > 0.05 ? "up" : diff < -0.05 ? "down" : "flat";
  }

  const bestRec = mine.reduce<ProgressRecord | null>((b, r) => (!b || pct(r) > pct(b) ? r : b), null);

  const counts: Record<string, number> = {};
  for (const r of mine.slice(-10)) for (const w of r.w) if (w) counts[w] = (counts[w] || 0) + 1;
  const weak = Object.entries(counts)
    .map(([label, count]) => ({ label, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 3);

  return {
    count: mine.length,
    best: bestRec ? bestRec.sc : 0,
    bestOf: bestRec ? bestRec.t : 10,
    avgLast5: avg(last5),
    trend,
    perfect: mine.filter((r) => r.t > 0 && r.sc === r.t).length,
    weak,
  };
}
