/**
 * Listen button (text-to-speech) for chapter cards.
 *
 * Uses the phone's own offline voice through expo-speech. One card is read at a time:
 * its text is split into sentences and spoken one after another; when the card ends,
 * playback stops. Android has no real "pause", so Pause stops and remembers the
 * sentence, and Play continues from that sentence.
 */
import { useSyncExternalStore } from "react";
import { Alert, Linking } from "react-native";
import * as Speech from "expo-speech";

export type TtsLang = "en" | "ur";

export interface TtsState {
  /** card being read, e.g. "overview:3"; null when idle */
  cardKey: string | null;
  label: string;
  status: "idle" | "playing" | "paused";
  rate: number;
}

// default 0.6x: a little slower than the phone voice's normal speed, easy for students to follow
export const TTS_RATES = [0.6, 0.7, 0.85, 1];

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
let voicesLoading: Promise<Speech.Voice[]> | null = null;
/** The phone's voices; the first call also starts Android's speech engine (shared by all callers) */
function getVoices(): Promise<Speech.Voice[]> {
  if (voicesCache && voicesCache.length) return Promise.resolve(voicesCache);
  if (!voicesLoading) {
    voicesLoading = (async () => {
      try {
        let v = await Speech.getAvailableVoicesAsync();
        // the engine can need a moment after it starts
        for (let n = 0; !v.length && n < 4; n++) {
          await new Promise((r) => setTimeout(r, 300));
          v = await Speech.getAvailableVoicesAsync();
        }
        voicesCache = v;
        return v;
      } catch {
        return [];
      } finally {
        voicesLoading = null;
      }
    })();
  }
  return voicesLoading;
}

const langOf = (v: Speech.Voice) =>
  (v.language || "").toLowerCase().replace("_", "-");

/** Voices that need the internet are left out: the app works offline */
const isOffline = (v: Speech.Voice) =>
  !/network|online/i.test(`${v.identifier} ${v.name}`);
/** Clearest first: "Enhanced" (high quality) voices before the default ones */
const best = (vs: Speech.Voice[]) =>
  [...vs].sort(
    (a, b) =>
      Number(b.quality === Speech.VoiceQuality.Enhanced) -
      Number(a.quality === Speech.VoiceQuality.Enhanced),
  )[0];

/** missing: "none" = the phone has no reading voice at all; "ur" = no Urdu voice */
type Picked = {
  ok: boolean;
  id?: string;
  language: string;
  missing?: "none" | "ur";
};
const picked: Partial<Record<TtsLang, Picked>> = {};

/** Best voice for a language, worked out once per app run */
async function pickVoice(l: TtsLang): Promise<Picked> {
  const cached = picked[l];
  if (cached) return cached;
  const p = await findVoice(l);
  // keep only a real answer (an empty voice list may just mean the engine was not ready)
  if (p.ok && voicesCache?.length) picked[l] = p;
  return p;
}

let warmed: TtsLang | null = null;
/**
 * Get the voice ready before the first tap: starts the speech engine, picks the voice and
 * loads it with a silent, empty utterance. Called a moment after a chapter opens.
 */
export async function warmUpTts(l: TtsLang) {
  if (warmed === l) return;
  warmed = l;
  const v = await pickVoice(l);
  if (!v.ok) {
    warmed = null; // engine not ready or voice missing: try again on the next chapter
    return;
  }
  if (state.status !== "idle") return;
  Speech.speak(" ", { language: v.language, voice: v.id, volume: 0 });
}

async function findVoice(l: TtsLang): Promise<Picked> {
  const all = await getVoices();
  // no voices even after the engine had time to start: no speech engine / voice on this phone
  if (!all.length)
    return {
      ok: false,
      language: l === "ur" ? "ur-PK" : "en-IN",
      missing: "none",
    };
  const voices = all.filter(isOffline);
  if (l === "ur") {
    const ur = voices.filter((v) => langOf(v).startsWith("ur"));
    // never read Urdu with an English voice: ask for the Urdu voice instead
    if (!all.some((v) => langOf(v).startsWith("ur")))
      return { ok: false, language: "ur-PK", missing: "ur" };
    const v = best(ur);
    return {
      ok: true,
      id: v?.identifier,
      language: v ? v.language.replace("_", "-") : "ur-PK",
    };
  }
  // Indian English first; any other offline English voice next; else the phone's default
  const v =
    best(voices.filter((x) => langOf(x).startsWith("en-in"))) ||
    best(voices.filter((x) => langOf(x).startsWith("en")));
  return {
    ok: true,
    id: v?.identifier,
    language: v ? v.language.replace("_", "-") : "en-IN",
  };
}

// ---- text -------------------------------------------------------------------
const EMOJI =
  /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{200D}✦✧★☆✓✔✗✘•◆◇▶►]/gu;

const ROMAN: Record<string, number> = {
  i: 1,
  ii: 2,
  iii: 3,
  iv: 4,
  v: 5,
  vi: 6,
  vii: 7,
  viii: 8,
  ix: 9,
  x: 10,
  xi: 11,
  xii: 12,
};

// unit after a number -> words (longest first). Single letters need a space before them,
// so "1990s" or "5A" are left alone.
const UNITS: [string, string][] = [
  ["km/h", "kilometres per hour"],
  ["m/s²", "metres per second squared"],
  ["m/s", "metres per second"],
  ["kWh", "kilowatt hours"],
  ["kW", "kilowatts"],
  ["kJ", "kilojoules"],
  ["km", "kilometres"],
  ["cm", "centimetres"],
  ["mm", "millimetres"],
  ["nm", "nanometres"],
  ["kg", "kilograms"],
  ["mg", "milligrams"],
  ["mL", "millilitres"],
  ["mol", "moles"],
  ["min", "minutes"],
  ["Hz", "hertz"],
  ["Pa", "pascals"],
  ["eV", "electron volts"],
  ["mA", "milliamperes"],
  ["μC", "microcoulombs"],
  ["μF", "microfarads"],
  ["J", "joules"],
  ["N", "newtons"],
  ["W", "watts"],
  ["V", "volts"],
  ["A", "amperes"],
  ["K", "kelvin"],
  ["s", "seconds"],
  ["g", "grams"],
  ["m", "metres"],
  ["L", "litres"],
];
const esc = (u: string) => u.replace(/[/]/g, "\\/");
const UNIT_RE = new RegExp(
  `(\\d)(${UNITS.map(([u]) => (u.length > 1 ? `\\s?${esc(u)}` : `\\s${esc(u)}`)).join("|")})(?![A-Za-z0-9²])`,
  "g",
);
const UNIT_WORD = new Map(UNITS.map(([u, w]) => [u, w]));

const SUP: Record<string, string> = {
  "⁰": "0",
  "¹": "1",
  "²": "2",
  "³": "3",
  "⁴": "4",
  "⁵": "5",
  "⁶": "6",
  "⁷": "7",
  "⁸": "8",
  "⁹": "9",
  "⁻": "minus ",
  "⁺": "plus ",
};

/** Words, abbreviations, units and symbols said the way a teacher reads them (English pages only) */
function speakableEnglish(t: string): string {
  return (
    t
      // "Q1." / "Q 12:" -> "Question 1"
      .replace(/\bQ\s?(\d+)\b\.?/g, "Question $1")
      // (i), (ii) … -> "Part 1." at the start of a line or sentence, else ", part 1,"
      .replace(
        /(^|[.!?:]\s*|\n\s*)?\(([ivx]{1,4})\)/g,
        (m, lead: string | undefined, r: string) =>
          !ROMAN[r]
            ? m
            : lead !== undefined
              ? `${lead}Part ${ROMAN[r]}. `
              : `, part ${ROMAN[r]}, `,
      )
      .replace(/\bi\.\s?e\.?(?=[\s,])/g, "that is")
      .replace(/\be\.\s?g\.?(?=[\s,])/g, "for example")
      .replace(/\betc\./g, "etcetera.")
      .replace(/\bviz\./g, "namely")
      .replace(/\bvs\.?(?=\s)/g, "versus")
      .replace(/\bapprox\./g, "approximately")
      .replace(/\bFig\.\s?/g, "Figure ")
      .replace(/\bEq\.\s?/g, "Equation ")
      .replace(/\bNo\.\s?(?=\d)/g, "number ")
      .replace(/\bAns\b\.?:?/g, "Answer:")
      .replace(/_{3,}/g, " blank ")
      .replace(/&/g, " and ")
      // units after numbers: 10 km/h, 5 kg, 20 m
      .replace(
        UNIT_RE,
        (m, d: string, u: string) => `${d} ${UNIT_WORD.get(u.trim()) || u}`,
      )
      // powers: 10⁴, C⁻¹ (a single ² or ³ is said as square / cube below)
      .replace(
        /[⁻⁺]?[⁰¹²³⁴⁵⁶⁷⁸⁹]{2,}|[⁻⁺][⁰¹²³⁴⁵⁶⁷⁸⁹]+|[⁰¹⁴⁵⁶⁷⁸⁹]/g,
        (p) => ` to the power ${[...p].map((c) => SUP[c] ?? c).join("")} `,
      )
      // minus sign before a number
      .replace(/(^|[\s(=,:])−\s?(?=\d)/g, "$1minus ")
      .replace(/°\s?C\b/g, " degree Celsius")
      .replace(/°/g, " degrees")
      .replace(/²/g, " square")
      .replace(/³/g, " cube")
      .replace(/√\s*/g, " root of ")
      // scientific notation: 9.0 × 10⁴ -> "9.0 times 10 to the power 4"
      .replace(/×\s*10 to the power/g, " times 10 to the power")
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
      .replace(/\s=\s/g, " equals ")
      // tidy spaces and doubled punctuation left by the replacements above
      .replace(/\s+([,;:.?!])/g, "$1")
      .replace(/,([:;.?!])/g, "$1")
      .replace(/,{2,}/g, ",")
  );
}

/**
 * Urdu marks that the voice cannot read. The takhallus sign ؔ over a poet's name (نازکیؔ) made the
 * voice spell the word letter by letter, so it is dropped; honorific signs are said in full.
 * Vowel marks (zer, zabar, pesh, shadda) are kept: they help the pronunciation.
 */
function speakableUrdu(t: string): string {
  return t
    .replace(/ؔ/g, "") // ؔ takhallus
    .replace(/ـ/g, "") // ـ tatweel
    .replace(/؎/g, " ") // ؎ verse sign
    .replace(/[ﷺؐ]/g, " صلی اللہ علیہ وسلم ") // ﷺ ؐ
    .replace(/ؑ/g, " علیہ السلام ") // ؑ
    .replace(/ؒ/g, " رحمۃ اللہ علیہ ") // ؒ
    .replace(/ؓ/g, " رضی اللہ عنہ ") // ؓ
    // year marks: ۲۰۲۶ء -> "۲۰۲۶ عیسوی", ۷۱۴ھ -> "۷۱۴ ہجری" (a lone ء was read as "hamza")
    // (the full stop ۔ U+06D4 may follow: "۱۹۳۳ء۔" in quiz options)
    .replace(/([0-9۰-۹٠-٩])\s?ء(?![ء-ۓە-ۿ])/g, "$1 عیسوی")
    .replace(/([0-9۰-۹٠-٩])\s?ھ(?![ء-ۓە-ۿ])/g, "$1 ہجری")
    .replace(/ +/g, " ");
}

/** Split into sentence-sized pieces (Android limits one utterance; Pause resumes per piece) */
function toChunks(text: string, l: TtsLang): string[] {
  let t = text.replace(EMOJI, " ");
  t = l === "en" ? speakableEnglish(t) : speakableUrdu(t);
  const lines = t
    .split(/\n+/)
    .map((s) => s.replace(/\s+/g, " ").trim())
    .filter((s) => /[A-Za-z0-9؀-ۿݐ-ݿ]/.test(s));
  const out: string[] = [];
  for (const line of lines) {
    // split only at a full stop / ? / ! followed by a space, so "9.0" or "3.14" stay whole
    const sentences = line
      .replace(/([.!?۔؟])\s+/g, "$1\u0001")
      .split("\u0001")
      .map((x) => x + " ");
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

// ---- help when a voice is missing ---------------------------------------------
const GOOGLE_TTS = "com.google.android.tts";

/** Google's voice list (download icon next to missing voices); else the phone's text-to-speech settings; else the Play Store */
async function openVoiceDownload() {
  const tries = [
    () => Linking.sendIntent("android.speech.tts.engine.INSTALL_TTS_DATA"),
    () => Linking.sendIntent("com.android.settings.TTS_SETTINGS"),
    () => Linking.openURL(`market://details?id=${GOOGLE_TTS}`),
  ];
  for (const t of tries) {
    try {
      await t();
      return;
    } catch {
      // try the next way
    }
  }
}

/** Play Store page of Google's free speech app (the voice engine) */
async function openVoiceApp() {
  try {
    await Linking.openURL(`market://details?id=${GOOGLE_TTS}`);
  } catch {
    Linking.openURL(
      `https://play.google.com/store/apps/details?id=${GOOGLE_TTS}`,
    ).catch(() => {});
  }
}

// the quiz voice reads every question: show the same help popup at most once a minute
const helpShownAt: Partial<Record<string, number>> = {};
function showVoiceHelp(missing: "none" | "ur" | "en") {
  const now = Date.now();
  if (now - (helpShownAt[missing] || 0) < 60000) return;
  helpShownAt[missing] = now;
  if (missing === "none") {
    Alert.alert(
      "Voice not available",
      'This phone does not have a reading voice yet.\n\nTap Install Voice to get the free "Speech Services by Google" app from the Play Store, then tap the speaker again.\n\nInternet is needed only for this download. After that, listening works offline.',
      [
        { text: "Not now", style: "cancel" },
        { text: "Install Voice", onPress: openVoiceApp },
      ],
    );
    return;
  }
  const lang = missing === "ur" ? "Urdu" : "English (India)";
  // The voice is downloaded inside Google's speech app. If the language is not in its list,
  // that app is missing or old, or another engine (e.g. Samsung's) is the phone's default.
  Alert.alert(
    `${missing === "ur" ? "Urdu" : "English"} voice not installed`,
    `This phone needs the ${lang} voice once.\n\n1. Tap Voice Settings. If ${lang} shows a download icon (⬇), tap it. You don't need to change the selected language: JiGUU picks the right voice by itself.\n\n2. If ${lang} is not there, tap Get Voice App to install or update "Speech Services by Google", and set it as the preferred engine (Settings → Text-to-speech output → Preferred engine).\n\nInternet is needed only for this download. After that, listening works offline.`,
    [
      { text: "Not now", style: "cancel" },
      { text: "Get Voice App", onPress: openVoiceApp },
      { text: "Voice Settings", onPress: openVoiceDownload },
    ],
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
      if (my !== session) return;
      const first = index === 0;
      finish();
      if (first)
        showVoiceHelp(voiceLang.toLowerCase().startsWith("ur") ? "ur" : "en");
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
    showVoiceHelp(voice.missing || (l === "ur" ? "ur" : "en"));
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

/** 0.6x → 0.7x → 0.85x → 1x → 0.6x; the current sentence restarts at the new speed */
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
