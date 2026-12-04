/**
 * "Aa" button in the header of chapter pages. Opens a small popup: A-  ·  size %  ·  A+.
 * The size is one app-wide setting (utils/font-size.ts).
 */
import React, { memo, useState } from "react";
import { Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { lightImpact } from "@/utils/haptics";
import { FONT_LEVELS, stepFontSize, useFontSize } from "@/utils/font-size";
import { Spacing } from "@/constants/theme";

const CYAN = "#00C6FF";

export const FontSizeButton = memo(function FontSizeButton({
  style,
  small,
}: {
  style?: any;
  small?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const level = useFontSize();
  const insets = useSafeAreaInsets();
  const min = level <= FONT_LEVELS[0];
  const max = level >= FONT_LEVELS[FONT_LEVELS.length - 1];

  const step = (d: -1 | 1) => {
    if ((d < 0 && min) || (d > 0 && max)) return;
    lightImpact();
    stepFontSize(d);
  };

  return (
    <>
      <Pressable
        onPress={() => {
          lightImpact();
          setOpen(true);
        }}
        hitSlop={8}
        accessibilityRole="button"
        accessibilityLabel="Font size"
        style={({ pressed }) => [
          style,
          pressed && { transform: [{ scale: 0.92 }] },
        ]}
      >
        <Text
          style={[styles.aa, small && { fontSize: 14 }]}
          maxFontSizeMultiplier={1}
        >
          Aa
        </Text>
      </Pressable>

      <Modal
        visible={open}
        transparent
        animationType="fade"
        onRequestClose={() => setOpen(false)}
      >
        <Pressable style={styles.backdrop} onPress={() => setOpen(false)}>
          <Pressable
            style={[styles.panel, { marginTop: insets.top + 70 }]}
            onPress={() => {}}
          >
            <Text style={styles.heading} maxFontSizeMultiplier={1}>
              Font Size
            </Text>
            <View style={styles.row}>
              <Pressable
                onPress={() => step(-1)}
                accessibilityRole="button"
                accessibilityLabel="Smaller text"
                style={({ pressed }) => [
                  styles.btn,
                  min && styles.btnOff,
                  pressed && !min && styles.pressed,
                ]}
              >
                <Text
                  style={[styles.btnText, { fontSize: 17 }]}
                  maxFontSizeMultiplier={1}
                >
                  A-
                </Text>
              </Pressable>
              <Text style={styles.value} maxFontSizeMultiplier={1}>
                {Math.round(level * 100)}%
              </Text>
              <Pressable
                onPress={() => step(1)}
                accessibilityRole="button"
                accessibilityLabel="Bigger text"
                style={({ pressed }) => [
                  styles.btn,
                  max && styles.btnOff,
                  pressed && !max && styles.pressed,
                ]}
              >
                <Text
                  style={[styles.btnText, { fontSize: 23 }]}
                  maxFontSizeMultiplier={1}
                >
                  A+
                </Text>
              </Pressable>
            </View>
            <View style={styles.dots}>
              {FONT_LEVELS.map((l) => (
                <View
                  key={l}
                  style={[styles.dot, l <= level && styles.dotOn]}
                />
              ))}
            </View>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
});

const styles = StyleSheet.create({
  aa: {
    color: "#FFFFFF",
    fontSize: 16,
    fontFamily: "NotoSans_700Bold",
    includeFontPadding: false,
  },
  backdrop: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.45)",
    alignItems: "flex-end",
    paddingHorizontal: Spacing.lg,
  },
  panel: {
    width: 230,
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 16,
    backgroundColor: "#162033",
    borderWidth: 1,
    borderColor: "rgba(0, 198, 255, 0.5)",
    alignItems: "center",
    elevation: 8,
  },
  heading: {
    color: "#FFFFFF",
    fontSize: 15,
    fontFamily: "NotoSans_700Bold",
    marginBottom: 12,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    alignSelf: "stretch",
  },
  btn: {
    width: 62,
    height: 48,
    borderRadius: 14,
    backgroundColor: CYAN,
    alignItems: "center",
    justifyContent: "center",
  },
  btnOff: { opacity: 0.35 },
  pressed: { transform: [{ scale: 0.94 }] },
  btnText: {
    color: "#FFFFFF",
    fontFamily: "NotoSans_700Bold",
    includeFontPadding: false,
  },
  value: {
    color: "#FFFFFF",
    fontSize: 17,
    fontFamily: "NotoSans_700Bold",
  },
  dots: { flexDirection: "row", gap: 6, marginTop: 12 },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "rgba(255,255,255,0.25)",
  },
  dotOn: { backgroundColor: CYAN },
});
