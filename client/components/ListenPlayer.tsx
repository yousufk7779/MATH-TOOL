import React, { memo } from "react";
import { View, Pressable, StyleSheet } from "react-native";
import Feather from "@expo/vector-icons/Feather";

import { ThemedText } from "@/components/ThemedText";
import { JiguuColors, Spacing, BorderRadius } from "@/constants/theme";
import { useTtsState, pause, resume, stop, cycleRate } from "@/utils/tts";

/** Small player shown at the bottom of a chapter while a card is being read */
export const ListenPlayer = memo(function ListenPlayer({
  accent,
}: {
  accent: string;
}) {
  const tts = useTtsState();
  if (tts.status === "idle" || !tts.cardKey) return null;
  const playing = tts.status === "playing";

  return (
    <View pointerEvents="box-none" style={styles.wrap}>
      <View style={[styles.bar, { borderColor: accent }]}>
        <Feather name="volume-2" size={18} color={accent} />
        <ThemedText style={styles.label} numberOfLines={1}>
          {playing ? "Reading" : "Paused"}
          {tts.label ? `: ${tts.label}` : ""}
        </ThemedText>
        <Pressable
          onPress={playing ? pause : resume}
          hitSlop={8}
          style={[styles.round, { backgroundColor: accent }]}
          accessibilityLabel={playing ? "Pause" : "Play"}
        >
          <Feather
            name={playing ? "pause" : "play"}
            size={16}
            color={JiguuColors.background}
          />
        </Pressable>
        <Pressable
          onPress={stop}
          hitSlop={8}
          style={styles.round}
          accessibilityLabel="Stop"
        >
          <Feather name="square" size={14} color={JiguuColors.textPrimary} />
        </Pressable>
        <Pressable
          onPress={cycleRate}
          hitSlop={8}
          style={styles.rate}
          accessibilityLabel="Reading speed"
        >
          <ThemedText style={styles.rateText}>{`${tts.rate}x`}</ThemedText>
        </Pressable>
      </View>
    </View>
  );
});

/** Space at the end of the scroll content so the player never covers the last lines */
export const ListenSpacer = memo(function ListenSpacer() {
  const tts = useTtsState();
  return tts.status === "idle" ? null : <View style={{ height: 70 }} />;
});

const styles = StyleSheet.create({
  wrap: {
    position: "absolute",
    left: Spacing.md,
    right: Spacing.md,
    bottom: Spacing.md,
  },
  bar: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm + 2,
    backgroundColor: JiguuColors.surface,
    borderWidth: 1.5,
    borderRadius: BorderRadius.sm,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    elevation: 8,
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  label: {
    flex: 1,
    fontFamily: "NotoSans_600SemiBold",
    fontSize: 14,
    lineHeight: 20,
    color: JiguuColors.textPrimary,
  },
  round: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: JiguuColors.surfaceLight,
  },
  rate: {
    minWidth: 48,
    height: 34,
    borderRadius: BorderRadius.xs,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: JiguuColors.surfaceLight,
    paddingHorizontal: Spacing.sm,
  },
  rateText: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 14,
    lineHeight: 20,
    color: JiguuColors.textPrimary,
  },
});
