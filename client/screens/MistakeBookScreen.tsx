import React, { useCallback, useState } from "react";
import { View, ScrollView, Pressable, StyleSheet } from "react-native";
import {
  useNavigation,
  useRoute,
  RouteProp,
  useFocusEffect,
} from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import Feather from "@expo/vector-icons/Feather";

import { ScreenWrapper } from "@/components/ScreenWrapper";
import { ThemedText } from "@/components/ThemedText";
import { JiguuColors, Spacing, BorderRadius } from "@/constants/theme";
import { RootStackParamList } from "@/navigation/RootStackNavigator";
import { SUBJECT_THEME, quizSubjectsFor } from "@/utils/quizSubjects";
import { mistakeCounts } from "@/utils/mistake-book";
import { getHomeRoute } from "@/utils/navigation-utils";
// NEW DESIGN trial: the page title shows only in the new design's label line; no purple
import { useInNewDesign } from "@/new-design/frameContext";
import { ACCENT as ND_ACCENT } from "@/new-design/theme";
import { ndStyles } from "@/new-design/lightStyles";

const BOOK = ["#FF5252", "#D32F2F", "#8E0000"];

/** My Mistake Book: a class's wrong answers by subject, with practice buttons */
export default function MistakeBookScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<RouteProp<RootStackParamList, "Mistakes">>();
  const className = route.params?.className || "Class 10";
  const nd = useInNewDesign();
  const [counts, setCounts] = useState<Record<string, number> | null>(null);

  // refresh when coming back from a practice
  useFocusEffect(
    useCallback(() => {
      let alive = true;
      mistakeCounts(className).then((c) => alive && setCounts(c));
      return () => {
        alive = false;
      };
    }, [className]),
  );

  const total = counts ? Object.values(counts).reduce((a, b) => a + b, 0) : 0;
  const subjects = quizSubjectsFor(className)
    .map((m) => m.subject)
    .filter((s) => (counts?.[s] || 0) > 0);
  const practise = (subject: string) =>
    navigation.navigate("Quiz", { className, mistakes: subject });

  return (
    <ScreenWrapper showBackButton homeRoute={getHomeRoute(className)}>
      <ScrollView
        contentContainerStyle={[styles.content, nd && styles.ndCentre]}
        showsVerticalScrollIndicator={false}
      >
        {nd ? (
          total > 0 && (
            <ThemedText style={styles.sub}>
              {`${total} ${total === 1 ? "question" : "questions"} to revise`}
            </ThemedText>
          )
        ) : (
          <View style={styles.header}>
            <ThemedText style={styles.title}>📕 My Mistake Book</ThemedText>
            <ThemedText style={styles.sub}>
              {total > 0
                ? `${total} ${total === 1 ? "question" : "questions"} to revise · ${className}`
                : className}
            </ThemedText>
          </View>
        )}

        {counts && total === 0 ? (
          <View style={styles.empty}>
            <ThemedText style={styles.emptyEmoji}>🎉</ThemedText>
            <ThemedText style={styles.emptyTitle}>No mistakes yet</ThemedText>
            <ThemedText style={styles.emptyText}>
              Questions you answer wrong in a quiz, the Daily Challenge or a
              chapter's MCQs will appear here, so you can practise just those.
            </ThemedText>
          </View>
        ) : null}

        {total > 0 && (
          <>
            {/* new design: each subject's own Practice button only */}
            {!nd && (
              <Pressable
                onPress={() => practise("all")}
                style={({ pressed }) => [
                  styles.allWrap,
                  pressed && { transform: [{ scale: 0.97 }] },
                ]}
              >
                <LinearGradient
                  colors={BOOK as any}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={styles.allButton}
                >
                  <Feather name="play" size={18} color="#FFFFFF" />
                  <ThemedText style={styles.allText}>
                    Practice All Mistakes
                  </ThemedText>
                </LinearGradient>
              </Pressable>
            )}

            <View style={styles.list}>
              {subjects.map((s) => {
                const theme = SUBJECT_THEME[s] || SUBJECT_THEME.Mathematics;
                const n = counts?.[s] || 0;
                return (
                  <LinearGradient
                    key={s}
                    colors={theme.colors as any}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.cardFrame}
                  >
                    <View style={styles.card}>
                      <ThemedText style={styles.cardEmoji}>
                        {theme.emoji}
                      </ThemedText>
                      <View style={styles.cardMid}>
                        <ThemedText style={styles.cardTitle} numberOfLines={1}>
                          {s}
                        </ThemedText>
                        <ThemedText style={styles.cardSub}>
                          {n} {n === 1 ? "mistake" : "mistakes"}
                        </ThemedText>
                      </View>
                      <Pressable
                        onPress={() => practise(s)}
                        style={({ pressed }) => [pressed && { opacity: 0.85 }]}
                      >
                        <LinearGradient
                          colors={(nd ? ND_ACCENT : theme.colors) as any}
                          start={{ x: 0, y: 0 }}
                          end={{ x: 1, y: 0 }}
                          style={styles.practice}
                        >
                          <ThemedText style={styles.practiceText}>
                            Practice
                          </ThemedText>
                        </LinearGradient>
                      </Pressable>
                    </View>
                  </LinearGradient>
                );
              })}
            </View>

            <ThemedText style={styles.hint}>
              Answer a question right twice in practice to clear it from your
              Mistake Book.
            </ThemedText>
          </>
        )}
      </ScrollView>
    </ScreenWrapper>
  );
}

const darkStyles = StyleSheet.create({
  content: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.lg,
    flexGrow: 1,
  },
  // new design: short content sits in the middle; a long list still scrolls from the top
  ndCentre: { justifyContent: "center" },
  header: {
    alignItems: "center",
    marginBottom: Spacing.xl,
  },
  title: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 22,
    lineHeight: 30,
    color: "#FFFFFF",
  },
  sub: {
    fontFamily: "NotoSans_400Regular",
    fontSize: 14,
    lineHeight: 20,
    color: "#FF8A80",
    marginTop: 2,
  },
  allWrap: {
    marginBottom: Spacing.xl,
    borderRadius: BorderRadius.lg,
    shadowColor: "#FF5252",
    shadowOpacity: 0.5,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
  },
  allButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: Spacing.sm,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.lg,
  },
  allText: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 17,
    lineHeight: 24,
    color: "#FFFFFF",
  },
  list: {
    gap: Spacing.md,
  },
  cardFrame: {
    borderRadius: BorderRadius.md,
    padding: 1.5,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    backgroundColor: "#141A2B",
    borderRadius: BorderRadius.md - 1.5,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.md,
  },
  cardEmoji: {
    fontSize: 26,
    lineHeight: 34,
  },
  cardMid: {
    flex: 1,
  },
  cardTitle: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 16,
    lineHeight: 22,
    color: "#FFFFFF",
  },
  cardSub: {
    fontFamily: "NotoSans_400Regular",
    fontSize: 13,
    lineHeight: 18,
    color: JiguuColors.textSecondary,
  },
  practice: {
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.full,
  },
  practiceText: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 14,
    lineHeight: 20,
    color: "#FFFFFF",
  },
  hint: {
    fontFamily: "NotoSans_400Regular",
    fontSize: 13,
    lineHeight: 19,
    color: JiguuColors.textSecondary,
    textAlign: "center",
    marginTop: Spacing.xl,
  },
  empty: {
    alignItems: "center",
    paddingVertical: Spacing["3xl"],
    paddingHorizontal: Spacing.lg,
  },
  emptyEmoji: {
    fontSize: 44,
    lineHeight: 56,
  },
  emptyTitle: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 18,
    lineHeight: 26,
    color: "#FFFFFF",
    marginTop: Spacing.sm,
  },
  emptyText: {
    fontFamily: "NotoSans_400Regular",
    fontSize: 14,
    lineHeight: 21,
    color: JiguuColors.textSecondary,
    textAlign: "center",
    marginTop: Spacing.xs,
  },
});
// NEW DESIGN trial: a light copy in the new design's light theme
const styles = ndStyles(darkStyles, ["allText", "practiceText"]);
