/**
 * NEW DESIGN grid tile: two-tone diagonal gradient (the item's own old capsule colours), soft shine,
 * icon (emoji in an outlined box) or a plain chapter number, white label that never breaks mid-word.
 * TileGrid lays tiles 2 per row (3 in landscape); an odd last tile spans the full row.
 */
import React, { memo } from "react";
import { StyleSheet, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { FadeInDown } from "react-native-reanimated";

import { useIsLandscape } from "@/hooks/useIsLandscape";
import { URDU_FONT_BOLD, toUrduDigits, urduTextBox } from "@/utils/urduFont";
import { FONT, Radius } from "@/new-design/theme";
import { Pressy, T } from "@/new-design/ui";

export interface TileItem {
  key: string;
  label: string;
  colors: string[];
  /** emoji shown in the outlined box */
  icon?: string;
  /** chapter number: shown plain, no box */
  number?: number;
  /** a small white badge on the right (e.g. a count) */
  badge?: string | number;
  onPress: () => void;
  testID?: string;
}

const GAP = 10;

// rough Noto Sans Bold glyph widths (em), to keep the longest word of a label on one line
function wordWidth(word: string): number {
  let w = 0;
  for (const ch of word) {
    if ("ijlI.,'!|:;".includes(ch)) w += 0.3;
    else if ("frt()-".includes(ch)) w += 0.42;
    else if ("mwMW".includes(ch)) w += 0.9;
    else if (ch >= "A" && ch <= "Z") w += 0.7;
    else w += 0.6;
  }
  return w * 1.08;
}

/** font size at which every word of the label fits the line (labels wrap only between words) */
export function fitFont(
  label: string,
  lineWidth: number,
  base: number,
  min = 10.5,
): number {
  const longest = Math.max(...label.split(/\s+/).map(wordWidth), 1);
  return Math.max(
    min,
    Math.min(base, Math.floor((lineWidth / longest) * 2) / 2),
  );
}

export const GridTile = memo(function GridTile({
  item,
  width,
  index = 0,
  minHeight = 80,
  urdu = false,
  centerLabel = false,
  labelSize = 14.5,
}: {
  item: TileItem;
  width: number;
  index?: number;
  minHeight?: number;
  urdu?: boolean;
  /** no icon or number: the label sits in the middle (class tiles) */
  centerLabel?: boolean;
  labelSize?: number;
}) {
  const hasNum = item.number !== undefined;
  const lead = item.icon ? 34 + 10 : hasNum ? 26 + 8 : 0;
  const badgeW = item.badge !== undefined ? 34 : 0;
  const lineWidth = width - 24 - lead - badgeW;
  const size = urdu ? 15 : fitFont(item.label, lineWidth, labelSize);
  const dark = item.colors[item.colors.length - 1];

  return (
    <Animated.View
      entering={FadeInDown.delay(Math.min(index, 12) * 35).duration(360)}
      style={{ width }}
    >
      <Pressy
        testID={item.testID}
        onPress={item.onPress}
        scaleTo={0.95}
        accessibilityRole="button"
        accessibilityLabel={item.label}
        style={[
          styles.tile,
          urdu && styles.tileRtl,
          centerLabel && styles.tileCenter,
          { minHeight, shadowColor: dark },
        ]}
      >
        <LinearGradient
          colors={item.colors as any}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={StyleSheet.absoluteFill}
        />
        <View style={[styles.shine, urdu && styles.shineRtl]} />
        {item.icon ? (
          <View style={styles.iconBox}>
            <T style={styles.emoji} maxFontSizeMultiplier={1}>
              {item.icon}
            </T>
          </View>
        ) : hasNum ? (
          <T
            weight="bold"
            color="#FFFFFF"
            style={styles.num}
            maxFontSizeMultiplier={1.1}
          >
            {urdu ? toUrduDigits(item.number!) : item.number}
          </T>
        ) : null}
        <T
          color="#FFFFFF"
          numberOfLines={urdu ? 3 : 4}
          textBreakStrategy="simple"
          android_hyphenationFrequency="none"
          maxFontSizeMultiplier={1.1}
          style={[
            centerLabel ? styles.labelCenter : styles.label,
            urdu
              ? [styles.urdu, urduTextBox(size, 30, 2.2, 0.7)]
              : {
                  fontFamily: FONT.bold,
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
    </Animated.View>
  );
});

/** Tiles in rows: 2 per row in portrait (odd last tile full width), 3 per row in landscape */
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
  const cols = land ? 3 : 2;
  const cell = Math.floor((width - GAP * (cols - 1)) / cols);
  const rows: TileItem[][] = [];
  for (let i = 0; i < items.length; i += cols)
    rows.push(items.slice(i, i + cols));
  const h = minHeight ?? (land ? 64 : 80);

  return (
    <View style={{ gap: GAP, width }}>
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
                minHeight={h}
                urdu={urdu}
                centerLabel={centerLabel}
                labelSize={labelSize}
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
    flex: 1,
    borderRadius: Radius.tile,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    overflow: "hidden",
    shadowOpacity: 0.35,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  tileRtl: { flexDirection: "row-reverse" },
  tileCenter: { justifyContent: "center" },
  shine: {
    position: "absolute",
    right: -30,
    top: -40,
    width: 110,
    height: 110,
    borderRadius: 55,
    backgroundColor: "rgba(255,255,255,0.12)",
  },
  shineRtl: { right: undefined, left: -30 },
  iconBox: {
    width: 34,
    height: 34,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.85)",
    alignItems: "center",
    justifyContent: "center",
  },
  emoji: { fontSize: 17, lineHeight: 22, textAlign: "center" },
  num: {
    minWidth: 26,
    fontSize: 18,
    lineHeight: 24,
    textAlign: "center",
    includeFontPadding: false,
  },
  label: { flex: 1, includeFontPadding: false, textAlignVertical: "center" },
  labelCenter: { textAlign: "center", includeFontPadding: false },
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
