/**
 * My Progress — quiz performance per subject for one class, read from this phone only (no network).
 * Urdu card is right to left in Nastaliq, with room for tall letters.
 */
import React, { useCallback, useState } from "react";
import { StyleSheet, View, ScrollView, Pressable, Alert } from "react-native";
import { useFocusEffect, useRoute, RouteProp } from "@react-navigation/native";
import { Feather } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

import { ScreenWrapper } from "@/components/ScreenWrapper";
import { ThemedText } from "@/components/ThemedText";
import { JiguuColors, Spacing, BorderRadius } from "@/constants/theme";
import { RootStackParamList } from "@/navigation/RootStackNavigator";
import { clearProgress, getProgress, ProgressRecord, summarize } from "@/utils/progress-storage";
import { SUBJECT_THEME, quizSubjectsFor } from "@/utils/quizSubjects";
import { URDU_FONT, URDU_FONT_BOLD, toUrduDigits, urduTextBox, useUrduFonts } from "@/utils/urduFont";

const SUBJECT_NAME: Record<string, string> = {
  English: "English",
  Mathematics: "Mathematics",
  Urdu: "اردو",
  Science: "Science",
  "Social Science": "Social Science",
};
// Nastaliq ک / گ at the start of right-aligned text reaches past the box edge: no-break spaces give it room
const edgeSafe = (t: string) => (/^[کگ]/.test(t) ? "    " + t : t);

export default function ProgressScreen() {
  const route = useRoute<RouteProp<RootStackParamList, "Progress">>();
  const className = route.params?.className || "Class 10";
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

  const onReset = () => {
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

  const anyQuiz = (records || []).some((r) => r.c === className);

  return (
    <ScreenWrapper showBackButton>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <ThemedText style={styles.pageTitle}>📊 My Progress · {className}</ThemedText>
        <ThemedText style={styles.pageNote}>Saved only on this phone · average = your last 5 quizzes</ThemedText>

        {records &&
          subjects.map(({ subject }) => {
            const sum = summarize(records, className, subject);
            const theme = SUBJECT_THEME[subject];
            const ur = subject === "Urdu";
            const n = (x: number) => (ur ? toUrduDigits(x) : String(x));
            const avgPct = Math.round(sum.avgLast5 * 100);
            const avgScore = Math.round(sum.avgLast5 * 10 * 10) / 10; // out of 10, one decimal
            const trendIcon =
              sum.trend === "up" ? "trending-up" : sum.trend === "down" ? "trending-down" : "minus";
            const trendColor =
              sum.trend === "up" ? "#22C55E" : sum.trend === "down" ? "#EF4444" : JiguuColors.textSecondary;

            return (
              <View key={subject} style={[styles.card, ur ? styles.cardUr : null, ur ? { borderRightColor: theme.colors[0] } : { borderLeftColor: theme.colors[0] }]}>
                {/* header: subject + quizzes taken */}
                <View style={[styles.cardHeader, ur && styles.rowReverse]}>
                  <ThemedText style={[styles.subjectName, ur && styles.urSubjectName, { color: theme.colors[0] }]}>
                    {theme.emoji} {SUBJECT_NAME[subject]}
                  </ThemedText>
                  <ThemedText style={[styles.count, ur && styles.urSmall]}>
                    {ur ? `کوئز: ${n(sum.count)}` : `${sum.count} ${sum.count === 1 ? "quiz" : "quizzes"}`}
                  </ThemedText>
                </View>

                {sum.count === 0 ? (
                  <ThemedText style={[styles.empty, ur && styles.urEmpty]}>
                    {ur ? "ابھی کوئی کوئز نہیں — ایک کوئز کھیلیے!" : "No quizzes yet — take one to see your progress!"}
                  </ThemedText>
                ) : (
                  <>
                    {/* stats */}
                    <View style={[styles.statsRow, ur && styles.rowReverse]}>
                      <View style={styles.stat}>
                        <ThemedText style={styles.statValue}>
                          {n(sum.best)}/{n(sum.bestOf)}
                        </ThemedText>
                        <ThemedText style={[styles.statLabel, ur && styles.urSmall]}>{ur ? "بہترین" : "Best"}</ThemedText>
                      </View>
                      <View style={styles.stat}>
                        <ThemedText style={styles.statValue}>{ur ? toUrduDigits(avgScore) : avgScore}</ThemedText>
                        <ThemedText style={[styles.statLabel, ur && styles.urSmall]}>{ur ? "اوسط" : "Average"}</ThemedText>
                      </View>
                      <View style={styles.stat}>
                        <ThemedText style={styles.statValue}>🎯 {n(sum.perfect)}</ThemedText>
                        <ThemedText style={[styles.statLabel, ur && styles.urSmall]}>10/10</ThemedText>
                      </View>
                      <View style={styles.stat}>
                        {sum.trend ? (
                          <Feather name={trendIcon as any} size={22} color={trendColor} />
                        ) : (
                          <ThemedText style={styles.statValue}>–</ThemedText>
                        )}
                        <ThemedText style={[styles.statLabel, ur && styles.urSmall]}>{ur ? "رجحان" : "Trend"}</ThemedText>
                      </View>
                    </View>

                    {/* average bar */}
                    <View style={[styles.barTrack, ur && styles.rowReverse]}>
                      <LinearGradient
                        colors={theme.colors as any}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                        style={[styles.barFill, { width: `${Math.max(4, avgPct)}%` }]}
                      />
                    </View>

                    {/* weak chapters / areas */}
                    {sum.weak.length > 0 && (
                      <View style={styles.weakBox}>
                        <ThemedText style={[styles.weakTitle, ur && styles.urWeakTitle]}>
                          {ur ? "دُہرائیے:" : "Revise:"}
                        </ThemedText>
                        {sum.weak.map((w) => (
                          <ThemedText key={w.label} style={[styles.weakItem, ur && styles.urWeakItem]} numberOfLines={ur ? 1 : 2}>
                            {ur
                              ? edgeSafe(`${w.label} (${toUrduDigits(w.count)} غلط)`)
                              : `• ${w.label} (${w.count} wrong)`}
                          </ThemedText>
                        ))}
                      </View>
                    )}
                  </>
                )}
              </View>
            );
          })}

        {anyQuiz && (
          <Pressable style={({ pressed }) => [styles.resetButton, pressed && { opacity: 0.8 }]} onPress={onReset}>
            <Feather name="trash-2" size={16} color={JiguuColors.textSecondary} />
            <ThemedText style={styles.resetText}>Reset progress</ThemedText>
          </Pressable>
        )}
      </ScrollView>
    </ScreenWrapper>
  );
}

const styles = StyleSheet.create({
  content: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xl,
    gap: Spacing.md,
  },
  pageTitle: {
    color: "#FFFFFF",
    fontSize: 20,
    lineHeight: 28,
    fontFamily: "NotoSans_700Bold",
    textAlign: "center",
  },
  pageNote: {
    color: JiguuColors.textSecondary,
    fontSize: 12.5,
    textAlign: "center",
    marginTop: -Spacing.sm,
  },
  card: {
    backgroundColor: JiguuColors.surface,
    borderRadius: BorderRadius.lg,
    borderLeftWidth: 4,
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  cardUr: { borderLeftWidth: 0, borderRightWidth: 4 },
  rowReverse: { flexDirection: "row-reverse" },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  subjectName: {
    fontSize: 17,
    lineHeight: 24,
    fontFamily: "NotoSans_700Bold",
  },
  count: {
    color: JiguuColors.textSecondary,
    fontSize: 13,
  },
  empty: {
    color: JiguuColors.textSecondary,
    fontSize: 14,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  stat: {
    flex: 1,
    alignItems: "center",
  },
  statValue: {
    color: "#FFFFFF",
    fontSize: 18,
    lineHeight: 26,
    fontFamily: "NotoSans_700Bold",
  },
  statLabel: {
    color: JiguuColors.textSecondary,
    fontSize: 12,
  },
  barTrack: {
    height: 8,
    borderRadius: 4,
    backgroundColor: "rgba(255,255,255,0.1)",
    overflow: "hidden",
    flexDirection: "row",
  },
  barFill: {
    height: "100%",
    borderRadius: 4,
  },
  weakBox: {
    gap: 2,
  },
  weakTitle: {
    color: "#FFD54F",
    fontSize: 13.5,
    fontFamily: "NotoSans_700Bold",
  },
  weakItem: {
    color: JiguuColors.textPrimary,
    fontSize: 14,
    lineHeight: 20,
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
  // Urdu card: Nastaliq, right to left, room for tall strokes
  urSubjectName: { fontFamily: URDU_FONT_BOLD, writingDirection: "rtl", ...urduTextBox(17, 36, 1.6, 0.55) },
  urSmall: { fontFamily: URDU_FONT, writingDirection: "rtl", ...urduTextBox(12, 26, 2.3, 0.55) },
  urEmpty: { fontFamily: URDU_FONT, writingDirection: "rtl", textAlign: "right", ...urduTextBox(14, 30, 2.3, 0.55) },
  urWeakTitle: { fontFamily: URDU_FONT_BOLD, writingDirection: "rtl", textAlign: "right", ...urduTextBox(13.5, 30, 2.3, 0.55) },
  urWeakItem: { fontFamily: URDU_FONT, writingDirection: "rtl", textAlign: "right", ...urduTextBox(14, 30, 2.45, 0.6) },
});
