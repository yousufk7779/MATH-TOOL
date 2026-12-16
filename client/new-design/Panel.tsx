/**
 * NEW DESIGN panel: a soft card with a thin border in the part's old capsule colour, a very faint
 * tint inside, and the part's name written ON the top border line (the line breaks around it).
 */
import React, { ReactNode } from "react";
import { StyleSheet, View } from "react-native";

import { URDU_FONT_BOLD, urduTextBox } from "@/utils/urduFont";
import { Palette, Radius, strongColour, withAlpha } from "@/new-design/theme";
import { T } from "@/new-design/ui";

const BORDER = 1.5;
// Urdu legend: a text box tall enough for the whole Nastaliq heading (tall ک / ل above, deep ے / ی
// below), so nothing is cut; the legend is exactly this tall, so it still sits centred on the line
const URDU_BOX = urduTextBox(16, 34, 2.4, 1.05);
const URDU_LEGEND_H =
  URDU_BOX.lineHeight + URDU_BOX.paddingTop + URDU_BOX.paddingBottom;

export function Panel({
  title,
  colors,
  palette: p,
  urdu = false,
  children,
}: {
  title: string;
  colors: string[];
  palette: Palette;
  urdu?: boolean;
  children: ReactNode;
}) {
  const c = strongColour(colors, p);
  const tint = withAlpha(c, p.mode === "dark" ? 0.07 : 0.06);
  const legendH = urdu ? URDU_LEGEND_H : 24;
  return (
    <View
      style={[
        styles.panel,
        {
          borderColor: withAlpha(c, p.mode === "dark" ? 0.6 : 0.5),
          backgroundColor: tint,
          paddingTop: legendH / 2 + 12,
        },
      ]}
    >
      {/* the legend sits on the top line: upper half = screen background, lower half = the panel tint */}
      <View
        style={[
          styles.legend,
          urdu ? styles.legendRtl : styles.legendLtr,
          {
            height: legendH,
            top: -BORDER / 2 - legendH / 2,
            backgroundColor: p.bg,
          },
        ]}
      >
        <View style={[styles.legendLower, { backgroundColor: tint }]} />
        <T
          numberOfLines={1}
          maxFontSizeMultiplier={1.1}
          color={c}
          style={urdu ? [styles.urdu, URDU_BOX] : styles.text}
        >
          {title}
        </T>
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    borderWidth: BORDER,
    borderRadius: Radius.panel,
    paddingHorizontal: 12,
    paddingBottom: 14,
    marginTop: 14,
  },
  legend: {
    position: "absolute",
    paddingHorizontal: 8,
    justifyContent: "center",
  },
  legendLtr: { left: 14 },
  legendRtl: { right: 14 },
  legendLower: {
    position: "absolute",
    left: 0,
    right: 0,
    top: "50%",
    bottom: 0,
  },
  text: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 14,
    lineHeight: 18,
    letterSpacing: 0.6,
    includeFontPadding: false,
  },
  urdu: {
    fontFamily: URDU_FONT_BOLD,
    writingDirection: "rtl",
    textAlign: "right",
  },
});
