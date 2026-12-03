/**
 * Listen button (text-to-speech) for chapter cards.
 *
 * Uses the phone's own offline voice through expo-speech. One card is read at a time:
 * its text is split into sentences and spoken one after another; when the card ends,
 * playback stops. Android has no real "pause", so Pause stops and remembers the
 * sentence, and Play continues from that sentence.
 */
import { useSyncExternalStore } from "react";
import { Alert } from "react-native";
import * as Speech from "expo-speech";

export type TtsLang = "en" | "ur";

export interface TtsState {
  /** card being read, e.g. "overview:3"; null when idle */
  cardKey: string | null;
  label: string;
  status: "idle" | "playing" | "paused";
  rate: number;
}

// default 0.6x: clearly slower than the phone voice's normal speed, easy for students to follow
export const TTS_RATES = [0.6, 0.75, 0.9, 1];

let state: TtsState = {
  cardKey: null,
  label: "",
  status: "idle",
  rate: TTS_RATES[0],
};
const listeners = new Set<() => void>();
const setState = (patch: Partial<TtsState>) => {
  const next = { ...state, ...patch };
  if (
    (Object.keys(next) as (keyof TtsState)[]).every((k) => next[k] === state[k])
  )
    return;
  state = next;
  listeners.forEach((l) => l());
};
/** Listen for changes without re-rendering (used by the chapter web view) */
export const subscribeTts = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};
export const getTtsState = () => state;

export function useTtsState(): TtsState {
  return useSyncExternalStore(subscribeTts, getTtsState);
}

// ---- current session --------------------------------------------------------
let chunks: string[] = [];
let index = 0;
let voiceId: string | undefined;
let voiceLang = "en-IN";
let session = 0; // bumps on every start/stop so stale callbacks are ignored

// ---- voices -----------------------------------------------------------------
let voicesCache: Speech.Voice[] | null = null;
async function getVoices(): Promise<Speech.Voice[]> {
  if (voicesCache && voicesCache.length) return voicesCache;
  try {
    let v = await Speech.getAvailableVoicesAsync();
    if (!v.length) {
      // the Android engine can need a moment after first use
      await new Promise((r) => setTimeout(r, 400));
      v = await Speech.getAvailableVoicesAsync();
    }
    voicesCache = v;
    return v;
  } catch {
    return [];
  }
}

const langOf = (v: Speech.Voice) =>
  (v.language || "").toLowerCase().replace("_", "-");

async function pickVoice(
  l: TtsLang,
): Promise<{ ok: boolean; id?: string; language: string }> {
  const voices = await getVoices();
  if (l === "ur") {
    const ur = voices.filter((v) => langOf(v).startsWith("ur"));
    // empty list = engine did not report voices; try anyway
    if (voices.length && !ur.length) return { ok: false, language: "ur-PK" };
    const best = ur.find((v) => !/network/i.test(v.identifier)) || ur[0];
    return {
      ok: true,
      id: best?.identifier,
      language: best ? langOf(best) : "ur-PK",
    };
  }
  const en = voices.filter((v) => langOf(v).startsWith("en-in"));
  const best = en.find((v) => !/network/i.test(v.identifier)) || en[0];
  return {
    ok: true,
    id: best?.identifier,
    language: best ? langOf(best) : "en-IN",
  };
}

// ---- text -------------------------------------------------------------------
const EMOJI =
  /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}✦✧★☆✓✔✗✘•◆◇▶►]/gu;

/** Symbols that a voice would skip or misread (English pages only) */
function speakableEnglish(t: string): string {
  return t
    .replace(/°\s?C\b/g, " degree Celsius")
    .replace(/°/g, " degrees")
    .replace(/²/g, " square")
    .replace(/³/g, " cube")
    .replace(/√\s*/g, " root of ")
    .replace(/×/g, " into ")
    .replace(/÷/g, " divided by ")
    .replace(/[→⟶]/g, " gives ")
    .replace(/⇌/g, " gives, reversibly, ")
    .replace(/≈/g, " approximately ")
    .replace(/≠/g, " not equal to ")
    .replace(/≤/g, " less than or equal to ")
    .replace(/≥/g, " greater than or equal to ")
    .replace(/±/g, " plus or minus ")
    .replace(/\s<\s/g, " less than ")
    .replace(/\s>\s/g, " greater than ")
    .replace(/π/g, " pi ")
    .replace(/Δ/g, " delta ")
    .replace(/Ω/g, " ohm ")
    .replace(/\s=\s/g, " equals ");
}

/** Split into sentence-sized pieces (Android limits one utterance; Pause resumes per piece) */
function toChunks(text: string, l: TtsLang): string[] {
  let t = text.replace(EMOJI, " ");
  if (l === "en") t = speakableEnglish(t);
  const lines = t
    .split(/\n+/)
    .map((s) => s.replace(/\s+/g, " ").trim())
    .filter((s) => /[A-Za-z0-9؀-ۿݐ-ݿ]/.test(s));
  const out: string[] = [];
  for (const line of lines) {
    const sentences = line.match(/[^.!?۔؟]+[.!?۔؟]*\s*/g) || [line];
    let cur = "";
    for (const s of sentences) {
      if ((cur + s).length > 350 && cur) {
        out.push(cur.trim());
        cur = "";
      }
      cur += s;
    }
    if (cur.trim()) out.push(cur.trim());
  }
  // a single piece over the limit (no full stops) is cut at spaces
  return out.flatMap((c) =>
    c.length <= 600 ? [c] : c.match(/.{1,500}(\s|$)/g) || [c],
  );
}

// ---- playback ---------------------------------------------------------------
function speakFrom(i: number) {
  const my = ++session;
  index = i;
  if (index >= chunks.length) {
    finish();
    return;
  }
  setState({ status: "playing" });
  Speech.speak(chunks[index], {
    language: voiceLang,
    voice: voiceId,
    rate: state.rate,
    onDone: () => {
      if (my === session) speakFrom(index + 1);
    },
    onError: () => {
      if (my === session) finish();
    },
  });
}

function finish() {
  session++;
  chunks = [];
  index = 0;
  setState({ cardKey: null, label: "", status: "idle" });
}

/** Read one card. Tapping the card that is already playing stops it. */
export async function playCard(
  cardKey: string,
  label: string,
  text: string,
  l: TtsLang,
) {
  if (state.cardKey === cardKey && state.status !== "idle") {
    stop();
    return;
  }
  Speech.stop();
  session++;
  const pieces = toChunks(text, l);
  if (!pieces.length) return;
  setState({
    cardKey,
    label: label.replace(EMOJI, " ").replace(/\s+/g, " ").trim(),
    status: "playing",
  });
  const my = session;
  const voice = await pickVoice(l);
  if (my !== session) return; // stopped or another card tapped meanwhile
  if (!voice.ok) {
    finish();
    Alert.alert(
      "Urdu voice not installed",
      "To listen to Urdu lessons, add the Urdu voice on your phone:\n\nSettings → Text-to-speech output → Google Text-to-speech → Install voice data → Urdu\n\nThe menu names can differ a little on some phones.",
    );
    return;
  }
  chunks = pieces;
  voiceId = voice.id;
  voiceLang = voice.language;
  speakFrom(0);
}

export function pause() {
  if (state.status !== "playing") return;
  session++;
  Speech.stop();
  setState({ status: "paused" });
}

export function resume() {
  if (state.status !== "paused") return;
  speakFrom(index);
}

export function stop() {
  if (state.status === "idle" && !state.cardKey) return;
  Speech.stop();
  finish();
}

/** 0.6x → 0.75x → 0.9x → 1x → 0.6x; the current sentence restarts at the new speed */
export function cycleRate() {
  const next =
    TTS_RATES[(TTS_RATES.indexOf(state.rate) + 1) % TTS_RATES.length];
  setState({ rate: next });
  if (state.status === "playing") {
    session++;
    Speech.stop();
    speakFrom(index);
  }
}

// ---- which chapters / cards get the button ------------------------------------
/** Maths in every class: no Listen button anywhere */
export function isMathsChapter(id?: string): boolean {
  return !!id && (/(^|-)math-/.test(id) || /^ch\d+$/.test(id));
}

/** Physics / Chemistry / general Science chapters: numerical cards are skipped */
export function isNumericalScienceChapter(id?: string): boolean {
  return !!id && /(phy|chem)|(^c[78]-sci-\d)/.test(id);
}
