/**
 * Aa Font size for chapter pages (A- / A+). One setting for the whole app, saved on this phone
 * (AsyncStorage), so every chapter opens at the size the student chose last.
 */
import { useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const KEY = "@jiguu_font_size_v1";

/** The five sizes; 1 = normal (how the app always looked). */
export const FONT_LEVELS = [0.85, 1, 1.15, 1.3, 1.5] as const;
const DEFAULT = 1;

let current: number = DEFAULT;
let loaded = false;
const listeners = new Set<(v: number) => void>();

const valid = (v: number) => (FONT_LEVELS as readonly number[]).includes(v);

/** Read the saved size once (call early; harmless to call again). */
export function loadFontSize(): Promise<number> {
  if (loaded) return Promise.resolve(current);
  return AsyncStorage.getItem(KEY)
    .then((raw) => {
      const v = Number(raw);
      if (raw && valid(v) && !loaded) {
        current = v;
        listeners.forEach((l) => l(current));
      }
    })
    .catch(() => {})
    .then(() => {
      loaded = true;
      return current;
    });
}

export function getFontSize() {
  return current;
}

export function setFontSize(v: number) {
  if (!valid(v) || v === current) return;
  current = v;
  loaded = true;
  listeners.forEach((l) => l(v));
  AsyncStorage.setItem(KEY, String(v)).catch(() => {});
}

/** One step smaller (-1) or bigger (+1); stays at the ends. */
export function stepFontSize(dir: -1 | 1) {
  const i = FONT_LEVELS.indexOf(current as any);
  const j = Math.max(
    0,
    Math.min(FONT_LEVELS.length - 1, (i < 0 ? 1 : i) + dir),
  );
  setFontSize(FONT_LEVELS[j]);
}

export function useFontSize(): number {
  const [v, setV] = useState(current);
  useEffect(() => {
    listeners.add(setV);
    setV(current);
    loadFontSize();
    return () => {
      listeners.delete(setV);
    };
  }, []);
  return v;
}
