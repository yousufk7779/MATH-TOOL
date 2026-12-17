/**
 * My Progress — quiz performance per subject for one class, read from this phone only (no network).
 * All labels are English (also on the Urdu card); Urdu chapter names keep their Nastaliq script.
 * Colourful but light: gradients and plain views only, no chart library.
 */
import React, { useCallback, useState } from "react";
import { StyleSheet, View, ScrollView, Pressable, Alert } from "react-native";
import { useFocusEffect, useRoute, RouteProp } from "@react-navigation/native";
import Feather from "@expo/vector-icons/Feather";
import { LinearGradient } from "expo-linear-gradient";

import { ScreenWrapper } from "@/components/ScreenWrapper";
import { ThemedText } from "@/components/ThemedText";
import { JiguuColors, Spacing, BorderRadius } from "@/constants/theme";
import { RootStackParamList } from "@/navigation/RootStackNavigator";
import { clearProgress, getProgress, ProgressRecord, summarize } from "@/utils/progress-storage";
import { SUBJECT_THEME, quizSubjectsFor } from "@/utils/quizSubjects";
// NEW DESIGN trial: the page title shows only in the new design's label line; no purple
import { useInNewDesign } from "@/new-design/frameContext";
import { URDU_FONT, urduTextBox, useUrduFonts } from "@/utils/urduFont";
import { ndStyles, ndText } from "@/new-design/lightStyles";
import { PinkButton, Popup } from "@/new-design/ui";

// Level badge from the average of the last 5 quizzes (same bands as the quiz result card)
const LEVELS = [
  { min: 0.9, label: "Champion", emoji: "🏆", color: "#FFD700" },
  { min: 0.7, label: "Star", emoji: "🌟", color: "#00E5FF" },
  { min: 0.5, label: "Rising", emoji: "👍", color: "#FFA726" },
  { min: 0, label: "Keep Going", emoji: "📚", color: "#FF6B6B" },
];
const isUrduText = (t: string) => /[\u0600-\u06FF]/.test(t);
// Nastaliq ک / گ at the start of a line reaches past the text box edge: no-break spaces give it room
const edgeSafe = (t: string) => (/^[کگ]/.test(t) ? "\u00A0\u00A0\u00A0\u00A0" + t : t);

export default function ProgressScreen() {
  const route = useRoute<RouteProp<RootStackParamList, "Progress">>();
  const className = route.params?.className || "Class 10";
  const nd = useInNewDesign();
  const [askReset, setAskReset] = useState(false);
  const subjects = quizSubjectsFor(className);
  const [records, setRecords] = useState<ProgressRecord[] | null>(null);
  useUrduFonts(subjects.some((s) => s.subject === "Urdu"));

  // reload whenever the screen is shown (e.g. after finishing a quiz)
  useFocusEffect(
    useCallback(() => {
      let alive = true;
      getProgress().then((r) => alive && setRecords(r));
      return () => {
        alive = false;
      };
    }, []),
  );

  const resetNow = async () => {
    await clearProgress(className);
    setRecords(await getProgress());
  };
  const onReset = () => {
    // NEW DESIGN trial: the design's own pop-up with a pink button
    if (nd) {
      setAskReset(true);
      return;
    }
    Alert.alert(
      "Reset progress",
      `Delete all saved quiz progress for ${className} on this phone? This cannot be undone.`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Reset",
          style: "destructive",
          onPress: async () => {
            await clearProgress(className);
            setRecords(await getProgress());
          },
        },
      ],
    );
  };

  const mine = (records || []).filter((r) => r.c === className);
  const totalQuizzes = mine.length;
  const totalPerfect = mine.filter((r) => r.t > 0 && r.sc === r.t).length;

  return (
    <ScreenWrapper showBackButton>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Summary banner */}
        <LinearGradient
          colors={
            nd
              ? ["#F062B5", "#FF6D00", "#F59E0B"]
              : ["#7C3AED", "#DB2777", "#F59E0B"]
          }
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.banner}
        >
          {!nd && (
            <ThemedText style={styles.bannerTitle}>📊 My Progress</ThemedText>
          )}
          {!nd && (
            <ThemedText style={styles.bannerClass}>{className}</ThemedText>
          )}
          <View style={styles.bannerStats}>
            <View style={styles.bannerPill}>
              <ThemedText style={styles.bannerPillText}>📝 {totalQuizzes} {totalQuizzes === 1 ? "quiz" : "quizzes"}</ThemedText>
            </View>
            <View style={styles.bannerPill}>
              <ThemedText style={styles.bannerPillText}>🎯 {totalPerfect} perfect</ThemedText>
            </View>
          </View>
          <ThemedText style={styles.bannerNote}>Saved only on this phone · average = last 5 quizzes</ThemedText>
        </LinearGradient>

        {records &&
          subjects.map(({ subject }) => {
            const sum = summarize(records, className, subject);
            const theme = SUBJECT_THEME[subject];
            const accent = theme.colors[0];
            const avgPct = Math.round(sum.avgLast5 * 100);
            const avgScore = Math.round(sum.avgLast5 * 100) / 10; // out of 10, one decimal
            const level = LEVELS.find((l) => sum.avgLast5 >= l.min) || LEVELS[LEVELS.length - 1];
            const trend =
              sum.trend === "up"
                ? { icon: "trending-up", color: "#22C55E", text: "Up" }
                : sum.trend === "down"
                  ? { icon: "trending-down", color: "#EF4444", text: "Down" }
                  : sum.trend === "flat"
                    ? { icon: "minus", color: "#94A3B8", text: "Steady" }
                    : null;

            return (
              <View key={subject} style={[styles.card, { borderColor: accent + "66" }]}>
                {/* gradient header: emoji, subject, quizzes taken */}
                <LinearGradient
                  colors={theme.colors as any}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.cardHeader}
                >
                  <View style={styles.emojiBubble}>
                    <ThemedText style={styles.emoji}>{theme.emoji}</ThemedText>
                  </View>
                  <ThemedText style={styles.subjectName} numberOfLines={1}>
                    {subject}
                  </ThemedText>
                  <View style={styles.countPill}>
                    <ThemedText style={styles.countText}>
                      {sum.count} {sum.count === 1 ? "quiz" : "quizzes"}
                    </ThemedText>
                  </View>
                </LinearGradient>

                {sum.count === 0 ? (
                  <View style={styles.emptyBox}>
                    {/* the app's own font, two lines: a title in the subject's colour, then the invitation */}
                    <ThemedText style={[styles.emptyTitle, { color: ndText(accent) }]}>🚀 No quizzes yet</ThemedText>
                    <ThemedText style={styles.emptyText}>Take your first {subject} quiz!</ThemedText>
                  </View>
                ) : (
                  <View style={styles.cardBody}>
                    {/* level badge */}
                    <View style={[styles.levelBadge, { borderColor: level.color, backgroundColor: level.color + "22" }]}>
                      <ThemedText style={[styles.levelText, { color: ndText(level.color) }]}>
                        {level.emoji} {level.label}
                      </ThemedText>
                    </View>

                    {/* stat tiles */}
                    <View style={styles.tiles}>
                      <View style={[styles.tile, { backgroundColor: "rgba(255, 215, 0, 0.12)", borderColor: "#FFD70055" }]}>
                        <ThemedText style={[styles.tileValue, { color: ndText("#FFD700") }]}>
                          {sum.best}/{sum.bestOf}
                        </ThemedText>
                        <ThemedText style={styles.tileLabel}>🏅 Best</ThemedText>
                      </View>
                      <View style={[styles.tile, { backgroundColor: accent + "22", borderColor: accent + "55" }]}>
                        <ThemedText style={[styles.tileValue, { color: ndText(accent) }]}>{avgScore}</ThemedText>
                        <ThemedText style={styles.tileLabel}>📈 Average</ThemedText>
                      </View>
                      <View style={[styles.tile, { backgroundColor: "rgba(34, 197, 94, 0.12)", borderColor: "#22C55E55" }]}>
                        <ThemedText style={[styles.tileValue, { color: ndText("#22C55E") }]}>{sum.perfect}</ThemedText>
                        <ThemedText style={styles.tileLabel}>🎯 10/10</ThemedText>
                      </View>
                      <View
                        style={[
                          styles.tile,
                          {
                            backgroundColor: (trend?.color || "#94A3B8") + "1F",
                            borderColor: (trend?.color || "#94A3B8") + "55",
                          },
                        ]}
                      >
                        {trend ? (
                          <Feather name={trend.icon as any} size={22} color={trend.color} />
                        ) : (
                          <ThemedText style={[styles.tileValue, { color: ndText("#94A3B8") }]}>–</ThemedText>
                        )}
                        <ThemedText style={styles.tileLabel}>{trend ? trend.text : "Trend"}</ThemedText>
                      </View>
                    </View>

                    {/* average bar */}
                    <View style={styles.barRow}>
                      <View style={styles.barTrack}>
                        <LinearGradient
                          colors={theme.colors as any}
                          start={{ x: 0, y: 0 }}
                          end={{ x: 1, y: 0 }}
                          style={[styles.barFill, { width: `${Math.max(4, avgPct)}%` }]}
                        />
                      </View>
                      <ThemedText style={[styles.barPct, { color: ndText(accent) }]}>{avgPct}%</ThemedText>
                    </View>

                    {/* weak chapters / areas */}
                    {sum.weak.length > 0 && (
                      <View style={styles.weakBox}>
                        <ThemedText style={styles.weakTitle}>📌 Revise</ThemedText>
                        {sum.weak.map((w) => (
                          <View key={w.label} style={styles.weakRow}>
                            <View style={[styles.weakDot, { backgroundColor: accent }]} />
                            {isUrduText(w.label) ? (
                              <ThemedText style={styles.weakUrdu} numberOfLines={1}>
                                {edgeSafe(w.label)}
                              </ThemedText>
                            ) : (
                              <ThemedText style={styles.weakItem} numberOfLines={1}>
                                {w.label}
                              </ThemedText>
                            )}
                            <View style={styles.wrongChip}>
                              <ThemedText style={styles.wrongChipText}>{w.count} wrong</ThemedText>
                            </View>
                          </View>
                        ))}
                      </View>
                    )}
                  </View>
                )}
              </View>
            );
          })}

        {totalQuizzes > 0 && nd && (
          <PinkButton
            label="Reset progress"
            icon="trash-2"
            onPress={onReset}
            style={{ marginTop: Spacing.sm }}
          />
        )}
        {totalQuizzes > 0 && !nd && (
          <Pressable style={({ pressed }) => [styles.resetButton, pressed && { opacity: 0.8 }]} onPress={onReset}>
            <Feather name="trash-2" size={16} color={JiguuColors.textSecondary} />
            <ThemedText style={styles.resetText}>Reset progress</ThemedText>
          </Pressable>
        )}
      </ScrollView>
      {nd && (
        <Popup
          visible={askReset}
          onClose={() => setAskReset(false)}
          title="Reset progress"
          subtitle={`Delete all saved quiz progress for ${className} on this phone? This cannot be undone.`}
        >
          <PinkButton
            label="Reset"
            icon="trash-2"
            onPress={() => {
              setAskReset(false);
              resetNow();
            }}
          />
        </Popup>
      )}
    </ScreenWrapper>
  );
}

const darkStyles = StyleSheet.create({
  content: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xl,
    gap: Spacing.md,
  },
  banner: {
    borderRadius: BorderRadius.xl,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    alignItems: "center",
  },
  bannerTitle: {
    color: "#FFFFFF",
    fontSize: 21,
    lineHeight: 29,
    fontFamily: "NotoSans_700Bold",
  },
  bannerClass: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 14,
    fontFamily: "NotoSans_600SemiBold",
  },
  bannerStats: {
    flexDirection: "row",
    gap: Spacing.sm,
    marginTop: Spacing.sm,
  },
  bannerPill: {
    backgroundColor: "rgba(0,0,0,0.22)",
    borderRadius: BorderRadius.full,
    paddingHorizontal: 12,
    paddingVertical: 4,
  },
  bannerPillText: {
    color: "#FFFFFF",
    fontSize: 13,
    fontFamily: "NotoSans_700Bold",
  },
  bannerNote: {
    fontFamily: "NotoSans_500Medium",
    color: "rgba(255,255,255,0.85)",
    fontSize: 11.5,
    marginTop: 6,
  },
  card: {
    backgroundColor: "#111A2E",
    borderRadius: BorderRadius.lg,
    borderWidth: 1.5,
    overflow: "hidden",
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: Spacing.md,
    gap: 10,
  },
  emojiBubble: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "rgba(255,255,255,0.25)",
    alignItems: "center",
    justifyContent: "center",
  },
  emoji: {
    fontSize: 18,
    lineHeight: 24,
  },
  subjectName: {
    flex: 1,
    color: "#FFFFFF",
    fontSize: 17,
    lineHeight: 24,
    fontFamily: "NotoSans_700Bold",
  },
  countPill: {
    backgroundColor: "rgba(0,0,0,0.25)",
    borderRadius: BorderRadius.full,
    paddingHorizontal: 10,
    paddingVertical: 3,
  },
  countText: {
    color: "#FFFFFF",
    fontSize: 12.5,
    fontFamily: "NotoSans_700Bold",
  },
  emptyBox: {
    margin: Spacing.md,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    borderWidth: 1.5,
    borderStyle: "dashed",
    borderColor: "rgba(255,255,255,0.2)",
  },
  emptyTitle: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 15,
    lineHeight: 21,
    textAlign: "center",
  },
  emptyText: {
    fontFamily: "NotoSans_500Medium",
    color: JiguuColors.textSecondary,
    fontSize: 13.5,
    lineHeight: 19,
    textAlign: "center",
    marginTop: 2,
  },
  cardBody: {
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  levelBadge: {
    alignSelf: "flex-start",
    borderWidth: 1.5,
    borderRadius: BorderRadius.full,
    paddingHorizontal: 12,
    paddingVertical: 3,
  },
  levelText: {
    fontSize: 13,
    fontFamily: "NotoSans_700Bold",
  },
  tiles: {
    flexDirection: "row",
    gap: 8,
  },
  tile: {
    flex: 1,
    alignItems: "center",
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    paddingVertical: 8,
  },
  tileValue: {
    fontSize: 18,
    lineHeight: 26,
    fontFamily: "NotoSans_700Bold",
  },
  tileLabel: {
    fontFamily: "NotoSans_500Medium",
    color: JiguuColors.textSecondary,
    fontSize: 11.5,
    marginTop: 2,
  },
  barRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  barTrack: {
    flex: 1,
    height: 10,
    borderRadius: 5,
    backgroundColor: "rgba(255,255,255,0.1)",
    overflow: "hidden",
  },
  barFill: {
    height: "100%",
    borderRadius: 5,
  },
  barPct: {
    fontSize: 13,
    fontFamily: "NotoSans_700Bold",
    minWidth: 38,
    textAlign: "right",
  },
  weakBox: {
    backgroundColor: "rgba(255, 213, 79, 0.08)",
    borderRadius: BorderRadius.md,
    padding: Spacing.sm,
    gap: 4,
  },
  weakTitle: {
    color: "#FFD54F",
    fontSize: 13.5,
    fontFamily: "NotoSans_700Bold",
  },
  weakRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  weakDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
  },
  weakItem: {
    fontFamily: "NotoSans_500Medium",
    flex: 1,
    color: JiguuColors.textPrimary,
    fontSize: 14,
    lineHeight: 20,
  },
  // Urdu chapter name inside the English list: Nastaliq with room for tall strokes
  weakUrdu: {
    flex: 1,
    color: JiguuColors.textPrimary,
    fontFamily: URDU_FONT,
    writingDirection: "rtl",
    textAlign: "left",
    ...urduTextBox(14, 30, 2.45, 0.6),
  },
  wrongChip: {
    backgroundColor: "rgba(239, 68, 68, 0.16)",
    borderRadius: BorderRadius.full,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  wrongChipText: {
    color: "#FCA5A5",
    fontSize: 11.5,
    fontFamily: "NotoSans_700Bold",
  },
  resetButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingVertical: 12,
    marginTop: Spacing.sm,
    borderRadius: BorderRadius.md,
    backgroundColor: "rgba(255,255,255,0.06)",
  },
  resetText: {
    color: JiguuColors.textSecondary,
    fontSize: 14.5,
    fontFamily: "NotoSans_700Bold",
  },
});
// NEW DESIGN trial: a light copy in the new design's light theme
const styles = ndStyles(darkStyles, [
  "bannerTitle",
  "bannerClass",
  "bannerPillText",
  "bannerNote",
  "subjectName",
  "countText",
]);
