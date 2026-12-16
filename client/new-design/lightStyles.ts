/**
 * NEW DESIGN light theme for the reused old screens (My Mistakes, My Progress, My Imp. Questions,
 * Search, About, Quiz and Exam results). Their own style sheets are dark; in the new design's light
 * theme each sheet is swapped for a light copy made here, colour by colour:
 *   dark navy backgrounds -> light surfaces, white / light-grey text -> dark text, faint white
 *   overlays -> faint navy overlays, pale accent text (cyan, gold …) -> the same hue, darker, so it
 *   reads on white. Bright fills (buttons, badges, gradients) stay as they are.
 * Styles named in `keepWhite` keep white text (text on a coloured button or banner).
 * The old design never uses the light copy. Chapter reading pages stay dark (not listed here).
 */
import { createContext, useContext } from "react";

import { designStore, themeStore } from "@/new-design/prefs";

/** true while the new design is on in the light theme */
export const isNdLight = () =>
  designStore.get() === "new" && themeStore.get() === "light";

/** set by the frame for screens that follow the light theme (ThemedText reads it for its default colour) */
export const NdLightContext = createContext(false);
export const useNdLight = () => useContext(NdLightContext);

export const LIGHT_TEXT = "#0E1A2B";
const LIGHT_TEXT2 = "#566176";
const NAVY_RGB = "14, 26, 43";

type Rgba = [number, number, number, number];

function parse(c: unknown): Rgba | null {
  if (typeof c !== "string") return null;
  const s = c.trim();
  let m = s.match(/^#([0-9a-f]{3}|[0-9a-f]{6}|[0-9a-f]{8})$/i);
  if (m) {
    let h = m[1];
    if (h.length === 3)
      h = h
        .split("")
        .map((x) => x + x)
        .join("");
    const n = parseInt(h.slice(0, 6), 16);
    const a = h.length === 8 ? parseInt(h.slice(6), 16) / 255 : 1;
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255, a];
  }
  m = s.match(
    /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([\d.]+)\s*)?\)$/i,
  );
  if (m) return [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]];
  return null;
}

const lin = (c: number) =>
  c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
const gam = (c: number) =>
  c <= 0.0031308 ? 12.92 * c : 1.055 * c ** (1 / 2.4) - 0.055;

/** OKLCH of an sRGB colour: [L 0..1, C, H degrees] */
function lch([r, g, b]: Rgba): [number, number, number] {
  const R = lin(r / 255);
  const G = lin(g / 255);
  const B = lin(b / 255);
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return [L, Math.hypot(a, bb), (Math.atan2(bb, a) * 180) / Math.PI];
}

function fromLch(L: number, C: number, H: number): string {
  const h = (H * Math.PI) / 180;
  const a = C * Math.cos(h);
  const b = C * Math.sin(h);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const rgb = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map((c) => Math.round(Math.min(1, Math.max(0, gam(c))) * 255));
  // hex, so old code can still append a two-digit alpha ("#RRGGBB" + "20")
  return (
    "#" +
    rgb
      .map((v) => v.toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase()
  );
}

const navy = (a: number) => `rgba(${NAVY_RGB}, ${+a.toFixed(3)})`;

function textColour(c: unknown): unknown {
  const p = parse(c);
  if (!p) return c;
  const [L, C, H] = lch(p);
  if (p[3] < 1 && C < 0.04 && L > 0.8) return navy(Math.min(1, p[3] + 0.15));
  if (C < 0.04) return L > 0.85 ? LIGHT_TEXT : L > 0.5 ? LIGHT_TEXT2 : c;
  // pale accent text: same hue, dark enough to read on white
  if (L > 0.68) return fromLch(0.52, Math.min(C, 0.16), H);
  return c;
}

function backgroundColour(c: unknown): unknown {
  const p = parse(c);
  if (!p) return c;
  const [L, C] = lch(p);
  if (p[3] < 1) {
    if (C < 0.04 && L > 0.8) return navy(p[3]);
    if (C < 0.05 && L < 0.3) return navy(p[3] * 0.35);
    return c;
  }
  if (C < 0.06 && L < 0.45) return L < 0.18 ? "#F5F6FA" : "#FFFFFF";
  return c;
}

function borderColour(c: unknown): unknown {
  const p = parse(c);
  if (!p) return c;
  const [L, C] = lch(p);
  if (p[3] < 1 && C < 0.04 && L > 0.8) return navy(Math.max(p[3], 0.12));
  if (C < 0.06 && L < 0.5) return "#E2E5EE";
  return c;
}

const BORDER_KEYS = [
  "borderColor",
  "borderTopColor",
  "borderBottomColor",
  "borderLeftColor",
  "borderRightColor",
];

/** a light copy of a style sheet */
export function lightStylesOf<T extends Record<string, any>>(
  dark: T,
  keepWhite: string[] = [],
): T {
  const out: Record<string, any> = {};
  for (const [name, style] of Object.entries(dark)) {
    if (!style || typeof style !== "object") {
      out[name] = style;
      continue;
    }
    const s: Record<string, any> = { ...style };
    if ("color" in s && !keepWhite.includes(name))
      s.color = textColour(s.color);
    if ("backgroundColor" in s)
      s.backgroundColor = backgroundColour(s.backgroundColor);
    for (const k of BORDER_KEYS) if (k in s) s[k] = borderColour(s[k]);
    if ("textShadowColor" in s) s.textShadowColor = "transparent";
    out[name] = s;
  }
  return out as T;
}

/**
 * The style sheet an old screen should use now: its own (dark) sheet, or the light copy while the new
 * design is in the light theme. Read at render time; the frame remounts the screen on a theme switch.
 */
export function ndStyles<T extends Record<string, any>>(
  dark: T,
  keepWhite: string[] = [],
): T {
  let light: T | null = null;
  return new Proxy(dark, {
    get(target, key: string) {
      if (!isNdLight()) return target[key];
      if (!light) light = lightStylesOf(target, keepWhite);
      return light[key];
    },
  });
}

/** an inline colour of an old screen, as text, for the current theme */
export const ndText = (c: string) =>
  isNdLight() ? (textColour(c) as string) : c;
/** … as a background */
export const ndBg = (c: string) =>
  isNdLight() ? (backgroundColour(c) as string) : c;
/** … as a border */
export const ndBorder = (c: string) =>
  isNdLight() ? (borderColour(c) as string) : c;
