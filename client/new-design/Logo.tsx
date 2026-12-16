/**
 * NEW DESIGN header logo. Subtitle is always "Learn Smart . Study Smarter" (owner rule).
 * Dark theme: the app's original JiguuLogo, unchanged. Light theme (white header): the same logo and
 * layout, where ONLY the white parts (the letters J and GUU, the pencil tip, "Learn Smart .") are navy;
 * the pink "i", the smile and the pink "Study Smarter" stay as they are.
 */
import React from "react";
import { Image, StyleSheet, Text, View } from "react-native";

import { JiguuLogo } from "@/components/JiguuLogo";
import { PINK, Palette } from "@/new-design/theme";

const onWhite = require("./assets/jiguu-logo-on-white.png");
const NAVY = "#121A2E";

export function NdLogo({ p }: { p: Palette }) {
  if (p.mode === "dark")
    return (
      <JiguuLogo size="small" showSubtitle subtitleSuffix="Study Smarter" />
    );
  // the small JiguuLogo's own sizes (components/JiguuLogo.tsx), letters in navy
  return (
    <View style={styles.container}>
      <Image source={onWhite} style={styles.logo} resizeMode="contain" />
      <View style={styles.subtitleWrapper}>
        <Text
          style={styles.subtitle}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.8}
          maxFontSizeMultiplier={1.15}
        >
          Learn Smart{" "}
          <Text style={styles.dot} maxFontSizeMultiplier={1.15}>
            .
          </Text>{" "}
          <Text style={styles.suffix} maxFontSizeMultiplier={1.15}>
            Study Smarter
          </Text>
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: "center", justifyContent: "center" },
  logo: { width: 140, height: 38 },
  subtitleWrapper: {
    height: 18,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    marginTop: -13,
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
    color: NAVY,
  },
  dot: { fontSize: 15, color: NAVY, position: "relative", top: -1 },
  suffix: {
    fontFamily: "NotoSans_400Regular",
    fontSize: 12.5,
    lineHeight: 16,
    includeFontPadding: false,
    color: PINK,
  },
});
