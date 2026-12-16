/**
 * NEW DESIGN header logo: the JiGUU logo image, bigger than the small JiguuLogo (owner: about the
 * old app's header size, header still compact), with the small logo's subtitle exactly as it was:
 * "Learn Smart . Study Smarter" (always).
 * Dark theme: the original image and colours. Light theme (white header): the same image where ONLY
 * the white parts (the letters J and GUU, the pencil tip) are navy, and "Learn Smart ." is navy; the
 * pink "i", the smile and the pink "Study Smarter" stay as they are.
 */
import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

import { PINK, Palette } from "@/new-design/theme";

const original = require("../../assets/images/jiguu-logo.png");
const onWhite = require("./assets/jiguu-logo-on-white.png");
const NAVY = "#121A2E";
// the image is 1060 × 514; its artwork leaves ~34% of the height empty below the letters, so the
// subtitle is pulled up into that space (the small JiguuLogo: −13 px at 38 px high)
const RATIO = 1060 / 514;

export function NdLogo({
  p,
  land = false,
  height,
  room,
}: {
  p: Palette;
  land?: boolean;
  /** image height (default: the header's) */
  height?: number;
  /** the width free for the logo (narrow phones): logo and subtitle shrink to fit it */
  room?: number;
}) {
  const full = height ?? (land ? 42 : 58);
  // the subtitle needs about 185 px at its normal 12.5 px size (200 leaves a margin)
  const fit = room ? Math.min(1, (room - 6) / 200) : 1;
  const h = room ? Math.min(full, Math.round(room / RATIO)) : full;
  const sub = Math.max(9, Math.round(12.5 * fit * 2) / 2);
  const w = Math.round(h * RATIO);
  const ink = p.mode === "dark" ? "#FFFFFF" : NAVY;
  return (
    <View style={styles.container}>
      <Image
        source={p.mode === "dark" ? original : onWhite}
        style={{ width: w, height: h }}
        resizeMode="contain"
      />
      <View
        style={[
          styles.subtitleWrapper,
          { marginTop: -Math.round(h * 0.34) },
          room ? { width: room, paddingHorizontal: 0 } : null,
        ]}
      >
        <Text
          // fixed-size header: the phone's font setting never makes it bigger
          style={[
            styles.subtitle,
            { color: ink, fontSize: sub, lineHeight: Math.round(sub * 1.3) },
          ]}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.8}
          maxFontSizeMultiplier={1}
        >
          Learn Smart{" "}
          <Text
            style={[styles.dot, { color: ink, fontSize: sub + 2.5 }]}
            maxFontSizeMultiplier={1}
          >
            .
          </Text>{" "}
          <Text
            style={[styles.suffix, { fontSize: sub }]}
            maxFontSizeMultiplier={1}
          >
            Study Smarter
          </Text>
        </Text>
      </View>
    </View>
  );
}

// the small JiguuLogo's subtitle styles (components/JiguuLogo.tsx), unchanged
const styles = StyleSheet.create({
  container: { alignItems: "center", justifyContent: "center" },
  subtitleWrapper: {
    height: 18,
    width: 240,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  subtitle: {
    width: "100%",
    textAlign: "center",
    fontFamily: "NotoSans_400Regular",
    fontSize: 12.5,
    lineHeight: 16,
    letterSpacing: 0.5,
    includeFontPadding: false,
  },
  dot: { fontSize: 15, position: "relative", top: -1 },
  suffix: {
    fontFamily: "NotoSans_400Regular",
    fontSize: 12.5,
    lineHeight: 16,
    includeFontPadding: false,
    color: PINK,
  },
});
