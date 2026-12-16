/**
 * NEW DESIGN (Chinar-style trial): every colour of the new design lives in this one file.
 * Change the accent, the footer colours or a whole palette here and the new design follows.
 * The old capsule design never reads this file.
 * Owner rules (2026-12-16): accent = JiGUU pink; NO purple or violet anywhere; every tile on one screen
 * has its own colour; header and footer are never grey.
 */
import { JiguuColors } from "@/constants/theme";

export type ThemeMode = "dark" | "light";

export interface Palette {
  mode: ThemeMode;
  /** screen background */
  bg: string;
  /** header and footer (dark: the screen's own navy; light: white) */
  bar: string;
  /** the one thin line under the header (and over the footer) */
  barLine: string;
  /** cards, side menu, pop-ups */
  surface: string;
  /** secondary buttons, inactive chips */
  surface2: string;
  /** borders, dividers */
  line: string;
  text: string;
  text2: string;
  text3: string;
  /** the grey "where you are" label under the header */
  label: string;
  /** soft shadow colour */
  shadow: string;
  /** scrim behind pop-ups and the side menu */
  scrim: string;
}

/** Default: JiGUU's own navy look */
export const DARK: Palette = {
  mode: "dark",
  bg: JiguuColors.background, // #0B0F1A, same as the old design and the splash
  bar: JiguuColors.background,
  barLine: "rgba(255, 255, 255, 0.16)",
  surface: "#141A2B",
  surface2: "#1C2338",
  line: "#273049",
  text: "#FFFFFF",
  text2: "#C3CADB",
  text3: "#8891A7",
  label: "#A9B1C2",
  shadow: "#000000",
  scrim: "rgba(3, 6, 14, 0.66)",
};

/** Light / white theme (switch in the side menu) */
export const LIGHT: Palette = {
  mode: "light",
  bg: "#F5F6FA",
  bar: "#FFFFFF",
  barLine: "#E2E5EE",
  surface: "#FFFFFF",
  surface2: "#F1F2F8",
  line: "#E4E6EF",
  text: "#0E1A2B",
  text2: "#566176",
  text3: "#8B95A7",
  label: "#6B7385",
  shadow: "#0F1F38",
  scrim: "rgba(5, 10, 20, 0.6)",
};

/** Chapter reading pages and the reused old screens stay dark in both themes (white answers) */
export const READING_BG = JiguuColors.background;

/** JiGUU pink: the "i" of the logo and "Study Smarter" */
export const PINK = "#e64da8";
/** Brand accent: raised Home button, switches, every main action button. A gentle JiGUU-pink gradient. */
export const ACCENT: [string, string] = ["#F062B5", "#D63A96"];
/** a readable single accent colour (labels, icons) per theme */
export const accentText = (p: Palette) =>
  p.mode === "dark" ? "#F062B5" : "#D63A96";

/** Footer: My Progress · Exam Mode · (HOME, pink) · My Mistakes · Search. Bright and all different. */
export const FOOTER_COLOURS = {
  progress: "#2ED19A",
  exam: "#FFA826",
  mistakes: "#FF5252",
  search: "#29C5FF",
};
/** the same footer colours, deeper, so they read on the white footer of the light theme */
export const FOOTER_COLOURS_LIGHT: typeof FOOTER_COLOURS = {
  progress: "#0C9B6E",
  exam: "#E07B00",
  mistakes: "#D7263D",
  search: "#0A8FD8",
};

/** Search result cards in the new design: one of these per card, in turn (bright, no purple) */
export const CARD_CYCLE = [
  "#FF7EB6",
  "#5CDBFF",
  "#FFA449",
  "#5EE07A",
  "#FFC83D",
  "#2EE8C8",
  "#FF5A4E",
  "#5B92FF",
];

/** Daily Challenge keeps its original warm "fire" colours (owner's choice) */
export const FIRE = ["#FFB300", "#FF6D00", "#FF1744"];

/* ───────── gradients: bright two-tone, diagonal, no purple or violet ─────────
 * Checked with a colour-distance script (OKLab): on every screen no two tiles share a colour family.
 */
const PINK_G = ["#FF7EB6", "#F0247A"];
const RED = ["#FF5A4E", "#C0142C"];
const ORANGE = ["#FFA449", "#F26A1B"];
const GOLD = ["#FFDA55", "#F2B000"];
const LIME = ["#D4EF5B", "#8CC63F"];
const GREEN = ["#5EE07A", "#179E52"];
const TURQUOISE = ["#2EE8C8", "#00A3A3"];
const SKY = ["#5CDBFF", "#14A6E0"];
const BLUE = ["#5B92FF", "#1B5BEA"];
const BRONZE = ["#E0A060", "#94531C"];

/** First screen: Daily Challenge (orange fire) + six classes, seven different colour families */
export const CLASS_TILES: { cls: string; label: string; colors: string[] }[] = [
  { cls: "Class 12", label: "Class 12", colors: PINK_G },
  { cls: "Class 11", label: "Class 11", colors: BLUE },
  { cls: "Class 10", label: "Class 10", colors: GOLD },
  { cls: "Class 9", label: "Class 9", colors: GREEN },
  { cls: "Class 8", label: "Class 8", colors: TURQUOISE },
  { cls: "Class 7", label: "Class 7", colors: SKY },
];

/**
 * One colour per subject for the whole new design (class screens, Quiz, Exam Mode, My Progress,
 * My Mistakes). No two tiles of one screen alike:
 *  Class 7–10: English green · Maths pink · Urdu turquoise · Science sky · Social Science orange ·
 *              Start Quiz blue · My Imp. Questions gold
 *  Class 11–12: English green · Maths pink · Physics red · Chemistry turquoise · Zoology orange ·
 *              Botany lime · Education sky · Political Science bronze · Start Quiz blue ·
 *              My Imp. Questions gold
 */
export const SUBJECT_COLOURS = {
  english: GREEN,
  maths: PINK_G,
  urdu: TURQUOISE,
  science: SKY,
  social: ORANGE,
  physics: RED,
  chemistry: TURQUOISE,
  zoology: ORANGE,
  botany: LIME,
  biology: LIME,
  education: SKY,
  polScience: BRONZE,
  quiz: BLUE,
  important: GOLD,
  /** Continue Reading: a rich deep teal, unlike every other tile on a class screen */
  continue: ["#1FA2A0", "#0B5F6F"],
};

/** the same colours by the app's quiz subject names (Quiz, Exam Mode, My Progress, My Mistakes) */
export const SUBJECT_BY_NAME: Record<string, string[]> = {
  English: GREEN,
  Mathematics: PINK_G,
  Urdu: TURQUOISE,
  Science: SKY,
  "Social Science": ORANGE,
  Physics: RED,
  Chemistry: TURQUOISE,
  Biology: LIME,
  Zoology: ORANGE,
  Botany: LIME,
  Education: SKY,
  "Political Science": BRONZE,
};

/** Panel (part) colours: the old chooser colours, purple ones replaced */
export const PART_COLOURS = {
  pink: ["#EC008C", "#FC6767"],
  sky: ["#00C6FF", "#0072FF"],
  amber: ["#F39C12", "#D35400"],
  green: ["#00B09B", "#96C93D"],
  teal: ["#26C6DA", "#006064"],
  red: ["#FF416C", "#FF4B2B"],
  orange: JiguuColors.gradients.deepOrange,
  greenLeaf: JiguuColors.gradients.green,
  gold: JiguuColors.gradients.gold,
};

const lum = (hex: string) => {
  const h = hex.replace("#", "");
  const n = parseInt(
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h,
    16,
  );
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/** The stop of a gradient that reads best as text / a line on this theme's background */
export function strongColour(colors: string[], p: Palette): string {
  const sorted = [...colors].sort((a, b) => lum(a) - lum(b));
  return p.mode === "dark" ? sorted[sorted.length - 1] : sorted[0];
}

/** "#RRGGBB" + alpha 0..1 -> "rgba(...)" */
export function withAlpha(hex: string, a: number): string {
  const h = hex.replace("#", "");
  const n = parseInt(
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h,
    16,
  );
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
}

export const Radius = { tile: 12, card: 20, panel: 18, pill: 999 };
export const FONT = {
  regular: "NotoSans_400Regular",
  medium: "NotoSans_500Medium",
  semi: "NotoSans_600SemiBold",
  bold: "NotoSans_700Bold",
};
