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

/** Daily Challenge keeps its original warm "fire" colours (owner's choice) */
export const FIRE = ["#FFB300", "#FF6D00", "#FF1744"];

/* ───────── gradients (no purple, no violet) ───────── */
const GREEN = ["#00B09B", "#96C93D"];
const PINKS = JiguuColors.gradients.pink; // #FF4081 → #880E4F
const RED = ["#FF5252", "#C62828"];
const ORANGE = JiguuColors.gradients.deepOrange; // #FF8A65 → #BF360C
const AMBER = ["#F39C12", "#D35400"];
const GOLD = ["#FFD54F", "#FFB300", "#FF8F00"];
const SKY = ["#00C6FF", "#0072FF"];
const TEAL_BLUE = ["#43CEA2", "#185A9D"];
const DEEP_TEAL = ["#26C6DA", "#006064"];
const MINT = ["#1DE9B6", "#00A389"];
const STEEL = ["#4B79A1", "#283E51"];
const SIENNA = ["#E2A66B", "#A0522D"];

/** First screen: the old capsule colours; Class 8 (was orange like Class 10) and Class 7 (was purple) changed */
export const CLASS_TILES: { cls: string; label: string; colors: string[] }[] = [
  { cls: "Class 12", label: "Class 12", colors: ["#ec008c", "#fc6767"] },
  { cls: "Class 11", label: "Class 11", colors: SKY },
  { cls: "Class 10", label: "Class 10", colors: AMBER },
  { cls: "Class 9", label: "Class 9", colors: ["#00b09b", "#96c93d"] },
  { cls: "Class 8", label: "Class 8", colors: RED },
  { cls: "Class 7", label: "Class 7", colors: DEEP_TEAL },
];

/**
 * One colour per subject for the whole new design (class screens, Quiz, Exam Mode, My Progress,
 * My Mistakes). No two subjects of one class screen look alike:
 *  Class 7–10: English green · Maths pink · Urdu teal-blue · Science red · Social Science orange ·
 *              Start Quiz sky blue · My Imp. Questions gold
 *  Class 11–12: English green · Maths pink · Physics red · Chemistry deep teal · Zoology sienna ·
 *              Botany mint · Education steel blue · Political Science orange · Start Quiz sky blue ·
 *              My Imp. Questions gold
 */
export const SUBJECT_COLOURS = {
  english: GREEN,
  maths: PINKS,
  urdu: TEAL_BLUE,
  science: RED,
  social: ORANGE,
  physics: RED,
  chemistry: DEEP_TEAL,
  zoology: SIENNA,
  botany: MINT,
  biology: MINT,
  education: STEEL,
  polScience: ORANGE,
  quiz: SKY,
  important: GOLD,
};

/** the same colours by the app's quiz subject names (Quiz, Exam Mode, My Progress, My Mistakes) */
export const SUBJECT_BY_NAME: Record<string, string[]> = {
  English: GREEN,
  Mathematics: PINKS,
  Urdu: TEAL_BLUE,
  Science: RED,
  "Social Science": ORANGE,
  Physics: RED,
  Chemistry: DEEP_TEAL,
  Biology: MINT,
  Zoology: SIENNA,
  Botany: MINT,
  Education: STEEL,
  "Political Science": ORANGE,
};

/** Panel (part) colours: the old chooser colours, purple ones replaced */
export const PART_COLOURS = {
  pink: ["#EC008C", "#FC6767"],
  sky: SKY,
  amber: AMBER,
  green: GREEN,
  teal: DEEP_TEAL,
  red: ["#FF416C", "#FF4B2B"],
  orange: ORANGE,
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
