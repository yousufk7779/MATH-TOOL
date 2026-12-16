/**
 * NEW DESIGN grid tile: a clean two-tone diagonal gradient (the item's own colours, no decoration),
 * icon (emoji in an outlined box) or a plain chapter number, white label that never breaks mid-word.
 * TileGrid lays tiles 2 per row (3 in landscape); an odd last tile spans the full row.
 * Owner rules (2026-12-16): every tile on one screen has the SAME height and the same font size.
 * Heights are fixed, never stretched to fill the screen: class and subject tiles 76 px, chapter tiles
 * 72 px (84 px for a whole list when one of its names needs 3 lines); chapter names semibold, ≤ 3 lines.
 * Urdu chapter tiles (owner 2026-12-17): the number small in the top right corner, the name below it over
 * the full width (so long names take fewer lines). Every name is measured in a hidden copy outside its tile
 * (no height limit: inside a fixed-height tile Android reports only the room the tile has), so the one
 * height per screen always fits the longest name in full, plus a safety margin; no name is ever cut.
 */
import React, { createContext, memo, useContext, useState } from "react";
import {
  LayoutChangeEvent,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Feather from "@expo/vector-icons/Feather";

import { useIsLandscape } from "@/hooks/useIsLandscape";
import { URDU_FONT_BOLD, toUrduDigits, urduTextBox } from "@/utils/urduFont";
import { FONT, Radius, strongColour } from "@/new-design/theme";
import { Pressy, T, usePalette } from "@/new-design/ui";

export interface TileItem {
  key: string;
  label: string;
  colors: string[];
  /** emoji shown in the outlined box */
  icon?: string;
  /** or a white line icon in the box (for tiles whose emoji would not show, e.g. a star on gold) */
  iconName?: keyof typeof Feather.glyphMap;
  /** chapter number: shown plain, no box */
  number?: number;
  /** a small white badge on the right (e.g. a count) */
  badge?: string | number;
  /** keep room for a badge that may appear later, so the name never reflows */
  badgeSlot?: boolean;
  onPress: () => void;
  testID?: string;
  /** at most this many lines for the name (default 3) */
  lines?: number;
  /** a tile drawn as an outline (screen colour, coloured border), never like a gradient tile beside it */
  outline?: boolean;
}

const GAP = 10;
const PAD_V = 12;
const MAX_LINES = 3;
/** tallest tile: a list whose longest name needs 3 lines */
const TALL = 84;
/** Urdu chapter tiles: the strip at the top that holds the small corner number, and the bottom margin */
const URDU_NUM_ROW = 16;
const URDU_BOTTOM = 4;
/** Urdu chapter names: size and line height (Nastaliq needs tall lines) */
const URDU_NAME = 14;
const urduLine = (size: number) => Math.round(size * 1.85);
/** extra room under the measured Urdu name, so nothing is ever cut on any phone */
const URDU_SAFE = 6;
const urduBoxOf = (size: number) => urduTextBox(size, urduLine(size), 2.2, 0.7);

/**
 * A hidden copy of an Urdu chapter name at the tile's label width with no height limit. It reports the
 * name's real height; a name over 2 lines first tries one step smaller (13 px), then may take 3 lines.
 */
function UrduMeasure({
  label,
  width,
  size,
  onDone,
}: {
  label: string;
  width: number;
  size: number;
  onDone: (shrink: number, h: number) => void;
}) {
  const [shrink, setShrink] = useState(0);
  const box = urduBoxOf(size - shrink);
  const onLayout = (e: LayoutChangeEvent) => {
    const th = e.nativeEvent.layout.height;
    const lines = Math.round(
      (th - box.paddingTop - box.paddingBottom) / box.lineHeight,
    );
    if (lines > 2 && shrink < 1) setShrink(shrink + 1);
    else onDone(shrink, th);
  };
  return (
    <View pointerEvents="none" style={[styles.measure, { width }]}>
      <T
        key={shrink}
        onLayout={onLayout}
        textBreakStrategy="simple"
        android_hyphenationFrequency="none"
        maxFontSizeMultiplier={1}
        style={[styles.urduName, box]}
      >
        {label}
      </T>
    </View>
  );
}

/** label heights of every tile on the screen (all grids share them, so every tile gets one height) */
type Group = {
  h: Record<string, number>;
  report: (key: string, h: number) => void;
};
export const TileGroup = createContext<Group>({ h: {}, report: () => {} });

/** the screen-wide store behind TileGroup (TileScreen); starts again when the window width changes */
export function useTileGroup(): Group {
  const { width } = useWindowDimensions();
  const [m, setM] = useState<{ w: number; h: Record<string, number> }>({
    w: width,
    h: {},
  });
  return {
    h: m.w === width ? m.h : {},
    report: (key, th) =>
      setM((cur) => {
        const h = cur.w === width ? cur.h : {};
        if (Math.abs((h[key] ?? -1) - th) < 0.5) return cur;
        return { w: width, h: { ...h, [key]: th } };
      }),
  };
}

/**
 * A very narrow phone (a large "display size": about 280–320 dp wide) gives tiles under this width.
 * Then chapter tiles go one per row and subject tiles put the icon above the name, so no name is cut.
 */
const NARROW = 135;
const narrowFor = (width: number) => (width - GAP) / 2 < NARROW;

/** columns of a grid (numbered = chapter tiles) */
export const colsOf = (land: boolean, width = 1000, numbered = false) =>
  land ? 3 : numbered && narrowFor(width) ? 1 : 2;
/** one cell's width */
export const cellOf = (width: number, land: boolean, numbered = false) => {
  const c = colsOf(land, width, numbered);
  return Math.floor((width - GAP * (c - 1)) / c);
};

/** the one label size for these tiles (screens with several grids pass all their tiles) */
export function labelSizeFor(
  items: TileItem[],
  cell: number,
  base: number,
  stacked = false,
): number {
  return Math.min(
    ...items.map((it) =>
      fitFont(
        it.label,
        stacked ? cell - 16 : cell - 24 - leadOf(it) - badgeOf(it),
        base,
        10.5,
        it.lines,
      ),
    ),
    base,
  );
}

// rough Noto Sans glyph widths (em), to keep every word of a label on one line
function wordWidth(word: string): number {
  let w = 0;
  for (const ch of word) {
    if ("ijlI.,'!|:;".includes(ch)) w += 0.3;
    else if ("frt()-".includes(ch)) w += 0.42;
    else if ("mwMW".includes(ch)) w += 0.9;
    else if (ch >= "A" && ch <= "Z") w += 0.7;
    else w += 0.6;
  }
  return w * 1.12;
}

/** lines a label needs at this size when it wraps only between words */
function linesAt(label: string, lineWidth: number, size: number): number {
  const space = 0.28 * size;
  let lines = 1;
  let cur = 0;
  for (const word of label.split(/\s+/)) {
    const w = wordWidth(word) * size;
    if (cur === 0) cur = w;
    else if (cur + space + w <= lineWidth) cur += space + w;
    else {
      lines++;
      cur = w;
    }
  }
  return lines;
}

/** the largest size (≤ base) at which every word fits a line and the label takes ≤ 3 lines */
export function fitFont(
  label: string,
  lineWidth: number,
  base: number,
  min = 10.5,
  maxLines = MAX_LINES,
): number {
  const longest = Math.max(...label.split(/\s+/).map(wordWidth), 1);
  for (let s = base; s > min; s -= 0.5) {
    if (longest * s <= lineWidth && linesAt(label, lineWidth, s) <= maxLines)
      return s;
  }
  return min;
}

/** width left for the label in a tile */
const leadOf = (it: TileItem) =>
  it.icon || it.iconName ? 34 + 10 : it.number !== undefined ? 24 + 8 : 0;
const badgeOf = (it: TileItem) =>
  it.badge !== undefined || it.badgeSlot ? 34 : 0;

/**
 * The one height for these tiles, worked out before they are drawn (no jump after layout): the normal
 * height, or TALL when a name needs 3 lines (or 2 lines under the icon of a narrow-phone tile).
 * Screens with several grids pass all their tiles, so every tile on the screen gets the same height.
 */
export function tileHeightFor(
  items: TileItem[],
  cell: number,
  size: number,
  normal: number,
  stacked = false,
): number {
  const lh = Math.round(size * 1.3);
  let need = normal;
  for (const it of items) {
    const lw = stacked ? cell - 16 : cell - 24 - leadOf(it) - badgeOf(it);
    const lines = Math.min(it.lines ?? MAX_LINES, linesAt(it.label, lw, size));
    const n = stacked ? 28 + 4 + lines * lh + 16 : lines * lh + PAD_V * 2;
    if (n > need) need = n;
  }
  return need > normal ? TALL : normal;
}

export const GridTile = memo(function GridTile({
  item,
  width,
  height,
  size,
  index = 0,
  urdu = false,
  centerLabel = false,
  stacked = false,
  onTextHeight,
  urduShrink = 0,
}: {
  item: TileItem;
  width: number;
  /** the screen's one tile height */
  height: number;
  /** the screen's one label size */
  size: number;
  index?: number;
  urdu?: boolean;
  /** no icon or number: the label sits in the middle (class tiles) */
  centerLabel?: boolean;
  /** narrow phone: the icon above the name, both centred */
  stacked?: boolean;
  /** reports the label's own height, so the grid can give every tile the tallest one's height */
  onTextHeight?: (key: string, h: number) => void;
  /** Urdu chapter tile: how many steps smaller its name is (from its hidden measured copy) */
  urduShrink?: number;
}) {
  const p = usePalette();
  const hasNum = item.number !== undefined;
  // Urdu chapter tile: the number in the corner, the name over the full width below it
  const urduNum = urdu && hasNum;
  const urduBox = urduBoxOf(Math.min(size, URDU_NAME) - urduShrink);
  const dark = item.colors[item.colors.length - 1];
  const line = item.outline ? strongColour(item.colors, p) : undefined;
  const ink = item.outline ? p.text : "#FFFFFF";
  // Urdu chapter names are measured outside the tile (UrduMeasure); other Urdu names here
  const onLayout = urduNum
    ? undefined
    : (e: LayoutChangeEvent) =>
        onTextHeight?.(item.key, e.nativeEvent.layout.height);

  return (
    <View style={{ width }}>
      <Pressy
        testID={item.testID}
        onPress={item.onPress}
        scaleTo={0.95}
        accessibilityRole="button"
        accessibilityLabel={item.label}
        style={[
          styles.tile,
          urdu && styles.tileRtl,
          urduNum && styles.tileUrduNum,
          centerLabel && styles.tileCenter,
          stacked && styles.tileStacked,
          { height, shadowColor: dark },
          item.outline && {
            backgroundColor: p.surface,
            borderWidth: 2,
            borderColor: line,
            elevation: 0,
            shadowOpacity: 0,
          },
        ]}
      >
        {item.outline ? null : (
          <LinearGradient
            colors={item.colors as any}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFill}
          />
        )}
        {item.iconName ? (
          <View
            style={[
              styles.iconBox,
              stacked && styles.iconSmall,
              line ? { borderColor: line } : null,
            ]}
          >
            <Feather
              name={item.iconName}
              size={stacked ? 15 : 18}
              color="#FFFFFF"
            />
          </View>
        ) : item.icon ? (
          <View
            style={[
              styles.iconBox,
              stacked && styles.iconSmall,
              line ? { borderColor: line } : null,
            ]}
          >
            <T
              style={[styles.emoji, stacked && styles.emojiSmall]}
              maxFontSizeMultiplier={1}
            >
              {item.icon}
            </T>
          </View>
        ) : hasNum ? (
          <T
            weight="bold"
            color="#FFFFFF"
            style={urduNum ? styles.numCorner : styles.num}
            maxFontSizeMultiplier={1}
          >
            {urdu ? toUrduDigits(item.number!) : item.number}
          </T>
        ) : null}
        <T
          color={ink}
          onLayout={onLayout}
          // class names stay on one line; any name shrinks a little rather than being cut or hidden
          // an Urdu chapter name is never cut short
          numberOfLines={
            urduNum
              ? undefined
              : centerLabel
                ? 1
                : (item.lines ?? MAX_LINES + 1)
          }
          adjustsFontSizeToFit={!urdu}
          minimumFontScale={0.6}
          textBreakStrategy="simple"
          android_hyphenationFrequency="none"
          maxFontSizeMultiplier={1}
          style={[
            centerLabel
              ? styles.labelCenter
              : stacked
                ? styles.labelStacked
                : styles.label,
            urduNum
              ? [styles.urduName, urduBox]
              : urdu
                ? [styles.urdu, urduTextBox(size, 30, 2.2, 0.7)]
                : {
                    // chapter names: semibold (owner: not bold); subject and class names: bold
                    fontFamily: hasNum ? FONT.semi : FONT.bold,
                    fontSize: size,
                    lineHeight: Math.round(size * 1.3),
                  },
          ]}
        >
          {item.label}
        </T>
        {item.badge !== undefined ? (
          <View style={styles.badge}>
            <T weight="bold" size={12} color={dark} maxFontSizeMultiplier={1}>
              {item.badge}
            </T>
          </View>
        ) : null}
      </Pressy>
    </View>
  );
});

/** Tiles in rows: 2 per row in portrait (odd last tile full width), 3 per row in landscape */
/** How a grid of these tiles will be laid out (the same sums TileGrid uses) */
export function gridLayout(
  items: TileItem[],
  width: number,
  land: boolean,
  opts: {
    labelSize?: number;
    minHeight?: number;
    urdu?: boolean;
    centerLabel?: boolean;
  } = {},
) {
  const { urdu = false, centerLabel = false } = opts;
  const numbered = items.some((it) => it.number !== undefined);
  const cols = colsOf(land, width, numbered);
  const cell = cellOf(width, land, numbered);
  // narrow phone: subject tiles put the icon above the name
  const stacked =
    !land &&
    !urdu &&
    !centerLabel &&
    !numbered &&
    cell < NARROW &&
    items.some((it) => it.icon || it.iconName);
  const base = opts.labelSize ?? (urdu ? 15 : 14.5);
  const size = urdu ? base : labelSizeFor(items, cell, base, stacked);
  const normal = opts.minHeight ?? (land ? 64 : 76);
  const height = urdu
    ? normal
    : tileHeightFor(items, cell, size, normal, stacked);
  return { cols, cell, stacked, size, normal, height, numbered };
}

export function TileGrid({
  items,
  width,
  minHeight,
  urdu = false,
  centerLabel = false,
  labelSize,
  indexOffset = 0,
}: {
  items: TileItem[];
  /** the width the grid may use */
  width: number;
  minHeight?: number;
  urdu?: boolean;
  centerLabel?: boolean;
  labelSize?: number;
  indexOffset?: number;
}) {
  const land = useIsLandscape();
  const group = useContext(TileGroup);
  const heights = group.h;
  // Urdu chapter tiles: how much smaller each name is (from its hidden measured copy)
  const [shrinks, setShrinks] = useState<Record<string, number>>({});

  const { cols, cell, stacked, size, normal, height, numbered } = gridLayout(
    items,
    width,
    land,
    { labelSize, minHeight, urdu, centerLabel },
  );
  const rows: TileItem[][] = [];
  for (let i = 0; i < items.length; i += cols)
    rows.push(items.slice(i, i + cols));

  // one height for the whole screen, known before drawing (Urdu: measured, hidden until then)
  const tallest = Math.max(0, ...Object.values(heights));
  const h = urdu
    ? Math.max(
        normal,
        Math.ceil(tallest) +
          (numbered ? URDU_NUM_ROW + URDU_BOTTOM + URDU_SAFE : PAD_V * 2),
      )
    : height;
  const urduWaiting = urdu && items.some((it) => heights[it.key] === undefined);

  const onTextHeight = group.report;
  const urduNum = urdu && numbered;
  const nameSize = Math.min(size, URDU_NAME);

  return (
    <View style={{ gap: GAP, width, opacity: urduWaiting ? 0 : 1 }}>
      {urduNum
        ? rows.flatMap((row) =>
            row.map((it) => {
              // the label width of this tile (an odd last tile spans the row)
              const w = (!land && row.length === 1 ? width : cell) - 24;
              return (
                <UrduMeasure
                  key={`${it.key}@${w}`}
                  label={it.label}
                  width={w}
                  size={nameSize}
                  onDone={(sh, th) => {
                    setShrinks((m) =>
                      m[it.key] === sh ? m : { ...m, [it.key]: sh },
                    );
                    group.report(it.key, th);
                  }}
                />
              );
            }),
          )
        : null}
      {rows.map((row, r) => {
        // portrait: an odd last tile spans the row; landscape: a short last row stays centred
        const full = !land && row.length === 1;
        return (
          <View
            key={row[0].key}
            style={[
              styles.row,
              urdu && styles.rowRtl,
              { justifyContent: "center" },
            ]}
          >
            {row.map((it, c) => (
              <GridTile
                key={it.key}
                item={it}
                index={indexOffset + r * cols + c}
                width={full ? width : cell}
                height={h}
                size={size}
                urdu={urdu}
                centerLabel={centerLabel}
                stacked={stacked}
                onTextHeight={onTextHeight}
                urduShrink={shrinks[it.key] ?? 0}
              />
            ))}
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: "row", gap: GAP, alignItems: "stretch" },
  rowRtl: { flexDirection: "row-reverse" },
  tile: {
    borderRadius: Radius.tile,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 12,
    overflow: "hidden",
    shadowOpacity: 0.35,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  tileRtl: { flexDirection: "row-reverse" },
  tileUrduNum: {
    flexDirection: "column",
    alignItems: "stretch",
    justifyContent: "center",
    paddingTop: URDU_NUM_ROW,
    paddingBottom: URDU_BOTTOM,
  },
  numCorner: {
    position: "absolute",
    top: 4,
    right: 11,
    fontSize: 12,
    lineHeight: 15,
    includeFontPadding: false,
  },
  // an Urdu chapter name: its own height, never stretched or shrunk (its own style, never mixed
  // with the flex: 1 of the other labels)
  urduName: {
    fontFamily: URDU_FONT_BOLD,
    writingDirection: "rtl",
    textAlign: "right",
  },
  // the hidden measuring copy: out of the layout, no height limit
  measure: { position: "absolute", left: 0, top: 0, opacity: 0 },
  tileCenter: { justifyContent: "center" },
  tileStacked: {
    flexDirection: "column",
    justifyContent: "center",
    gap: 4,
    paddingHorizontal: 8,
  },
  iconSmall: { width: 28, height: 28, borderRadius: 8 },
  emojiSmall: { fontSize: 14, lineHeight: 18 },
  labelStacked: { textAlign: "center", includeFontPadding: false },
  iconBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.85)",
    // a soft dark backdrop, so an emoji shows on light tiles too (gold, lime, yellow)
    backgroundColor: "rgba(0,0,0,0.16)",
    alignItems: "center",
    justifyContent: "center",
  },
  emoji: { fontSize: 17, lineHeight: 22, textAlign: "center" },
  num: {
    minWidth: 24,
    fontSize: 17,
    lineHeight: 22,
    textAlign: "center",
    includeFontPadding: false,
  },
  label: { flex: 1, includeFontPadding: false },
  labelCenter: { flex: 1, textAlign: "center", includeFontPadding: false },
  urdu: {
    flex: 1,
    fontFamily: URDU_FONT_BOLD,
    writingDirection: "rtl",
    textAlign: "right",
  },
  badge: {
    minWidth: 26,
    height: 22,
    paddingHorizontal: 6,
    borderRadius: 11,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
});
