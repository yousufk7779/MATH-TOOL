import React, { memo, useCallback, useState } from "react";
import { View, Pressable, StyleSheet, Modal } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Feather from "@expo/vector-icons/Feather";
import { useFocusEffect } from "@react-navigation/native";

import { ThemedText } from "@/components/ThemedText";
import { JiguuColors, Spacing, BorderRadius } from "@/constants/theme";
import { lightImpact } from "@/utils/haptics";
import {
  DAILY_CLASSES,
  DailyStatus,
  getDailyStatus,
  setDailyClass,
} from "@/utils/daily-challenge";
import { useIsLandscape } from "@/hooks/useIsLandscape";

// warm "fire" colours, so the card stands apart from the class buttons below it
const FIRE = ["#FFB300", "#FF6D00", "#FF1744"];
const CLASS_COLOURS: Record<string, string[]> = {
  "Class 10": ["#F39C12", "#D35400"],
  "Class 9": ["#00b09b", "#96c93d"],
  "Class 8": ["#FF8A65", "#FF3D00"],
  "Class 7": ["#E040FB", "#7B1FA2"],
  // Class 11 and 12: same colours as their buttons on the first screen
  "Class 11 Science": ["#00C6FF", "#0072FF"],
  "Class 11 Arts": ["#00C6FF", "#0072FF"],
  "Class 12 Science": ["#ec008c", "#fc6767"],
  "Class 12 Arts": ["#ec008c", "#fc6767"],
};
// "Class 11 Science" -> ["Class 11", "Science"]; "Class 9" -> ["Class 9"]
const splitChoice = (c: string) => {
  const m = c.match(/^(Class \d+) (.+)$/);
  return m ? [m[1], m[2]] : [c];
};

/** Daily Challenge card on the first screen: streak, today's state, and the class picker */
export const DailyChallengeCard = memo(function DailyChallengeCard({
  onStart,
  compact = false,
}: {
  onStart: (cls: string) => void;
  /** slimmer card for short screens */
  compact?: boolean;
}) {
  const [status, setStatus] = useState<DailyStatus | null>(null);
  const [picker, setPicker] = useState(false);
  // landscape: a wider class picker, four classes per row, so it fits the short screen
  const land = useIsLandscape();

  // refresh whenever the screen comes back (after finishing a challenge)
  useFocusEffect(
    useCallback(() => {
      let alive = true;
      getDailyStatus().then((s) => alive && setStatus(s));
      return () => {
        alive = false;
      };
    }, []),
  );

  const open = () => {
    lightImpact();
    if (!status?.cls) setPicker(true);
    else onStart(status.cls);
  };

  const choose = async (cls: string) => {
    const s = await setDailyClass(cls);
    setStatus(s);
    setPicker(false);
    onStart(cls);
  };

  const streak = status?.streak ?? 0;
  const done = !!status?.doneToday;
  const subtitle = !status?.cls
    ? "10 quick questions every day"
    : done
      ? `Done today · ${status.todayScore ?? 0}/10`
      : `10 questions · ${status.cls}`;

  return (
    <>
      <Pressable
        onPress={open}
        style={({ pressed }) => [
          styles.shadow,
          { transform: [{ scale: pressed ? 0.97 : 1 }] },
        ]}
        accessibilityRole="button"
        accessibilityLabel={`Daily Challenge. ${subtitle}. Streak ${streak} ${streak === 1 ? "day" : "days"}.`}
      >
        <LinearGradient
          colors={FIRE as any}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.frame}
        >
          <View style={[styles.card, compact && styles.cardCompact]}>
            {/* streak */}
            <LinearGradient
              colors={FIRE as any}
              start={{ x: 0, y: 0 }}
              end={{ x: 0, y: 1 }}
              style={[styles.flame, compact && styles.flameCompact]}
            >
              <ThemedText style={styles.flameEmoji}>🔥</ThemedText>
              <ThemedText style={styles.flameNum} maxFontSizeMultiplier={1.1}>
                {streak}
              </ThemedText>
            </LinearGradient>

            {/* title + state */}
            <View style={styles.middle}>
              <ThemedText
                style={styles.title}
                numberOfLines={1}
                maxFontSizeMultiplier={1.15}
              >
                Daily Challenge
              </ThemedText>
              <ThemedText
                style={styles.subtitle}
                numberOfLines={1}
                maxFontSizeMultiplier={1.1}
              >
                {subtitle}
              </ThemedText>
            </View>

            {/* class chip (change class) + play / done */}
            <View style={styles.right}>
              {status?.cls ? (
                <Pressable
                  onPress={() => setPicker(true)}
                  hitSlop={8}
                  style={styles.classChip}
                >
                  <ThemedText
                    style={styles.classChipText}
                    maxFontSizeMultiplier={1.1}
                  >
                    {status.cls.replace("Class ", "").replace("Science", "Sci")}
                  </ThemedText>
                  <Feather
                    name="chevron-down"
                    size={12}
                    color={JiguuColors.textSecondary}
                  />
                </Pressable>
              ) : null}
              <View style={[styles.go, done && styles.goDone]}>
                <Feather
                  name={done ? "check" : "play"}
                  size={16}
                  color="#FFFFFF"
                />
              </View>
            </View>
          </View>
        </LinearGradient>
      </Pressable>

      {/* class picker */}
      <Modal
        transparent
        visible={picker}
        animationType="fade"
        onRequestClose={() => setPicker(false)}
        statusBarTranslucent
      >
        <Pressable style={styles.overlay} onPress={() => setPicker(false)}>
          <Pressable onPress={() => {}}>
            <LinearGradient
              colors={FIRE as any}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.pickerFrame}
            >
              <View style={[styles.picker, land && styles.pickerLand]}>
                <ThemedText style={styles.pickerTitle}>
                  Choose Your Class
                </ThemedText>
                <ThemedText style={[styles.pickerSub, land && styles.pickerSubLand]}>
                  Your daily questions come from this class or stream
                </ThemedText>
                <View style={styles.pickerGrid}>
                  {DAILY_CLASSES.map((c) => (
                    <Pressable
                      key={c}
                      onPress={() => choose(c)}
                      style={[styles.pickerItemWrap, land && styles.pickerItemWrapLand]}
                    >
                      <LinearGradient
                        colors={CLASS_COLOURS[c] as any}
                        start={{ x: 0.5, y: 0 }}
                        end={{ x: 0.5, y: 1 }}
                        style={[
                          styles.pickerItem,
                          land && styles.pickerItemLand,
                          status?.cls === c && styles.pickerItemOn,
                        ]}
                      >
                        <ThemedText style={styles.pickerItemText}>
                          {splitChoice(c)[0]}
                        </ThemedText>
                        {splitChoice(c)[1] ? (
                          <ThemedText style={styles.pickerItemSub}>
                            {splitChoice(c)[1]}
                          </ThemedText>
                        ) : null}
                      </LinearGradient>
                    </Pressable>
                  ))}
                </View>
              </View>
            </LinearGradient>
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
});

const styles = StyleSheet.create({
  shadow: {
    borderRadius: BorderRadius.lg,
    shadowColor: "#FF6D00",
    shadowOpacity: 0.55,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 10,
  },
  frame: {
    borderRadius: BorderRadius.lg,
    padding: 1.5,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    backgroundColor: "#141A2B",
    borderRadius: BorderRadius.lg - 1.5,
    paddingVertical: Spacing.sm + 2,
    paddingLeft: Spacing.sm + 2,
    paddingRight: Spacing.md,
  },
  cardCompact: {
    paddingVertical: Spacing.xs + 2,
  },
  flameCompact: {
    width: 42,
    height: 42,
    borderRadius: 12,
  },
  flame: {
    width: 48,
    height: 48,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  flameEmoji: {
    fontSize: 15,
    lineHeight: 18,
  },
  flameNum: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 16,
    lineHeight: 20,
    color: "#FFFFFF",
  },
  middle: {
    flex: 1,
  },
  title: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 16.5,
    lineHeight: 22,
    color: "#FFFFFF",
  },
  subtitle: {
    fontFamily: "NotoSans_400Regular",
    fontSize: 12.5,
    lineHeight: 17,
    color: "#FFD0A8",
  },
  right: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  classChip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.22)",
  },
  classChipText: {
    fontFamily: "NotoSans_600SemiBold",
    fontSize: 12,
    lineHeight: 16,
    color: JiguuColors.textSecondary,
  },
  go: {
    width: 34,
    height: 34,
    borderRadius: 17,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FF6D00",
  },
  goDone: {
    backgroundColor: "#43A047",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    alignItems: "center",
    justifyContent: "center",
    padding: Spacing.xl,
  },
  pickerFrame: {
    borderRadius: BorderRadius.md + 2,
    padding: 2,
  },
  picker: {
    width: 300,
    maxWidth: "100%",
    backgroundColor: JiguuColors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.xl,
    alignItems: "center",
  },
  pickerLand: {
    width: 560,
    paddingVertical: Spacing.lg,
  },
  pickerSubLand: {
    marginBottom: Spacing.md,
  },
  pickerItemWrapLand: {
    width: "22%",
  },
  pickerItemLand: {
    paddingVertical: Spacing.sm,
  },
  pickerTitle: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 19,
    lineHeight: 26,
    color: "#FFFFFF",
  },
  pickerSub: {
    fontFamily: "NotoSans_400Regular",
    fontSize: 13.5,
    lineHeight: 19,
    color: JiguuColors.textSecondary,
    textAlign: "center",
    marginTop: Spacing.xs,
    marginBottom: Spacing.lg,
  },
  pickerGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: Spacing.md,
    justifyContent: "center",
  },
  pickerItemWrap: {
    width: "46%",
  },
  pickerItem: {
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.sm,
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.3)",
  },
  pickerItemOn: {
    borderColor: "#FFFFFF",
    borderWidth: 2.5,
  },
  pickerItemSub: {
    fontFamily: "NotoSans_600SemiBold",
    fontSize: 12,
    lineHeight: 16,
    color: "rgba(255,255,255,0.9)",
  },
  pickerItemText: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 15,
    lineHeight: 20,
    color: "#FFFFFF",
  },
});
