/**
 * NEW DESIGN (Chinar-style trial): every colour of the new design lives in this one file.
 * Change the accent, the footer colours or a whole palette here and the new design follows.
 * The old capsule design never reads this file.
 */
import { JiguuColors } from "@/constants/theme";

export type ThemeMode = "dark" | "light";

export interface Palette {
  mode: ThemeMode;
  /** screen background (never plain white) */
  bg: string;
  /** header, footer, cards, side menu */
  surface: string;
  /** secondary buttons, inactive chips */
  surface2: string;
  /** borders, dividers */
  line: string;
  text: string;
  text2: string;
  text3: string;
  /** soft shadow colour of the header / footer */
  shadow: string;
  /** scrim behind pop-ups and the side menu */
  scrim: string;
}

/** Default: JiGUU's own navy look */
export const DARK: Palette = {
  mode: "dark",
  bg: JiguuColors.background, // #0B0F1A, same as the old design and the splash
  surface: "#141A2B",
  surface2: "#1C2338",
  line: "#273049",
  text: "#FFFFFF",
  text2: "#C3CADB",
  text3: "#8891A7",
  shadow: "#000000",
  scrim: "rgba(3, 6, 14, 0.66)",
};

/** Light / white theme (switch in the side menu) */
export const LIGHT: Palette = {
  mode: "light",
  bg: "#F5F6FA",
  surface: "#FFFFFF",
  surface2: "#F1F2F8",
  line: "#E4E6EF",
  text: "#0E1A2B",
  text2: "#566176",
  text3: "#8B95A7",
  shadow: "#0F1F38",
  scrim: "rgba(5, 10, 20, 0.6)",
};

/** Chapter reading pages and the reused old screens stay dark in both themes (white answers) */
export const READING_BG = JiguuColors.background;

/** Brand accent: raised Home button, photo ring, switches. JiGUU blue -> purple. */
export const ACCENT: [string, string] = ["#304FFE", "#8E24AA"];
/** a readable single accent colour (labels, icons) per theme */
export const accentText = (p: Palette) =>
  p.mode === "dark" ? "#8C9EFF" : "#5B2BD0";

/** Footer: My Progress · Exam Mode · (HOME) · My Mistakes · My Class (provisional, change freely) */
export const FOOTER_COLOURS = {
  progress: "#FFC233",
  exam: "#9B6BFF",
  mistakes: "#FF5F6D",
  myClass: "#2ED19A",
};
/** the same footer colours, deeper, so they read on the white footer of the light theme */
export const FOOTER_COLOURS_LIGHT: typeof FOOTER_COLOURS = {
  progress: "#C98A00",
  exam: "#6D35E8",
  mistakes: "#D7263D",
  myClass: "#0C9B6E",
};

/** Daily Challenge keeps its original warm "fire" colours (owner's choice) */
export const FIRE = ["#FFB300", "#FF6D00", "#FF1744"];

/** Same gradients as today's capsule buttons on the first screen */
export const CLASS_TILES: { cls: string; label: string; colors: string[] }[] = [
  { cls: "Class 12", label: "Class 12", colors: ["#ec008c", "#fc6767"] },
  { cls: "Class 11", label: "Class 11", colors: ["#00C6FF", "#0072FF"] },
  { cls: "Class 10", label: "Class 10", colors: ["#F39C12", "#D35400"] },
  { cls: "Class 9", label: "Class 9", colors: ["#00b09b", "#96c93d"] },
  { cls: "Class 8", label: "Class 8", colors: ["#FF8A65", "#FF3D00"] },
  { cls: "Class 7", label: "Class 7", colors: ["#E040FB", "#7B1FA2"] },
];

/** Same gradients as today's capsule buttons on the class screens */
export const SUBJECT_COLOURS = {
  english: ["#00B09B", "#96C93D"],
  maths: JiguuColors.gradients.pink,
  urdu: ["#43CEA2", "#185A9D"],
  science: JiguuColors.gradients.purple,
  social: JiguuColors.gradients.deepOrange,
  education: ["#43CEA2", "#185A9D"],
  polScience: JiguuColors.gradients.deepOrange,
  physics: ["#FF512F", "#DD2476"],
  chemistry: ["#8E2DE2", "#4A00E0"],
  botany: ["#11998e", "#38ef7d"],
  zoology: ["#00C6FF", "#0072FF"],
  quiz: JiguuColors.gradients.brightBlue,
  important: ["#FFB300", "#FF6F00"],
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
