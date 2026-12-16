/**
 * 🔊 Quiz voice for every quiz (Quiz, Daily Challenge, Mistake practice, Exam Mode). When ON the quiz
 * reads each question with its options, says whether the answer was right, and reads the result card.
 * Uses the same offline phone voice as the chapter Listen button.
 * Owner (2026-12-16): every quiz STARTS with the voice OFF. The speaker button turns it on or off for
 * that quiz only: nothing is saved, and an "on" saved by an older version is ignored (and cleared).
 */
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { playCard, stop, type TtsLang } from "@/utils/tts";

const KEY = "@jiguu_quiz_voice_v1";

let on = false;
let loaded = false;
const listeners = new Set<(v: boolean) => void>();

export function loadQuizVoice(): Promise<boolean> {
  if (!loaded) {
    loaded = true;
    // an older version saved the switch; it is no longer used
    AsyncStorage.removeItem(KEY).catch(() => {});
  }
  return Promise.resolve(on);
}

export const isQuizVoiceOn = () => on;

export function setQuizVoice(v: boolean) {
  loaded = true;
  if (v === on) return;
  on = v;
  if (!v) stop();
  listeners.forEach((l) => l(v));
}

/** A quiz screen opens or closes: the voice goes back to OFF */
export const resetQuizVoice = () => setQuizVoice(false);

export function useQuizVoice(): boolean {
  const [v, setV] = useState(on);
  useEffect(() => {
    listeners.add(setV);
    setV(on);
    loadQuizVoice();
    return () => {
      listeners.delete(setV);
    };
  }, []);
  return v;
}

let n = 0;
/** Read a line out (only when the voice is ON); anything still being read is cut off first. */
export function sayQuiz(text: string, lang: TtsLang = "en") {
  if (!on || !text.trim()) return;
  playCard(`quiz:${++n}`, "Quiz", text, lang);
}

export const stopQuizVoice = () => stop();

// ---- text for the voice --------------------------------------------------------
const SUP: Record<string, string> = {
  "0": "⁰",
  "1": "¹",
  "2": "²",
  "3": "³",
  "4": "⁴",
  "5": "⁵",
  "6": "⁶",
  "7": "⁷",
  "8": "⁸",
  "9": "⁹",
  "-": "⁻",
  "+": "⁺",
};

/** Question / option HTML → plain words (powers kept as ², ³ … so the voice says "square", "to the power"). */
export function speakText(html: string): string {
  return (html || "")
    .replace(/<sup>\s*([0-9+-]+)\s*<\/sup>/gi, (_, p: string) =>
      [...p].map((c) => SUP[c] ?? c).join(""),
    )
    .replace(/<br\s*\/?>/gi, ". ")
    .replace(/<\/(p|div|li)>/gi, ". ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/_{3,}/g, " blank ")
    .replace(/\s+/g, " ")
    .replace(/(\.\s*){2,}/g, ". ")
    .trim();
}

const URDU_LETTERS = ["الف", "ب", "ج", "د"];
const end = (s: string) => (/[.!?۔؟]$/.test(s) ? s : s + (s ? "." : ""));

/** "Question 3. … Option A: … Option B: …" (Urdu: "سوال ۳ … (الف) … (ب) …") */
export function questionSpeech(
  num: number,
  question: string,
  options: string[],
  urdu: boolean,
): string {
  const q = speakText(question);
  if (urdu)
    return [
      `سوال ${num}۔ ${q.replace(/[.]$/, "")}۔`,
      ...options.map(
        (o, i) =>
          `${URDU_LETTERS[i] || i + 1}: ${speakText(o).replace(/[.]$/, "")}۔`,
      ),
    ].join(" ");
  return [
    `Question ${num}. ${end(q)}`,
    ...options.map(
      (o, i) => `Option ${String.fromCharCode(65 + i)}: ${end(speakText(o))}`,
    ),
  ].join(" ");
}

/** "Correct! Well done!" / "Not quite. The correct answer is B: …" */
export function answerSpeech(
  correct: boolean,
  praise: string,
  correctIdx: number,
  correctOption: string,
  urdu: boolean,
) {
  const opt = speakText(correctOption).replace(/[.۔]$/, "");
  if (urdu)
    return correct
      ? `درست! ${praise}`
      : `غلط۔ صحیح جواب ہے ${URDU_LETTERS[correctIdx] || ""}: ${opt}۔`;
  return correct
    ? `Correct! ${praise}`
    : `Not quite. The correct answer is ${String.fromCharCode(65 + correctIdx)}: ${opt}.`;
}
