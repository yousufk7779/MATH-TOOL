import React, { useCallback, useMemo, useState } from "react";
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
import { Bookmark, getBookmarks, removeBookmark } from "@/utils/bookmarks";
import { getHomeRoute } from "@/utils/navigation-utils";
// NEW DESIGN trial: the page title shows only in the new design's label line; no purple
import { useInNewDesign } from "@/new-design/frameContext";
import { URDU_FONT, useUrduFonts } from "@/utils/urduFont";
import { ndStyles } from "@/new-design/lightStyles";

const GOLD = ["#FFE082", "#FFB300", "#FF8F00"];
const SUBJECT_STYLE: Record<string, { emoji: string; color: string }> = {
  Mathematics: { emoji: "🧮", color: "#FF4081" },
  Science: { emoji: "🔬", color: "#42A5F5" },
  "Social Science": { emoji: "🌍", color: "#AB47BC" },
  English: { emoji: "📖", color: "#66BB6A" },
  Urdu: { emoji: "✒️", color: "#26C6DA" },
  Physics: { emoji: "⚛️", color: "#42A5F5" },
  Chemistry: { emoji: "🧪", color: "#66BB6A" },
  Botany: { emoji: "🌿", color: "#26A69A" },
  Zoology: { emoji: "🐾", color: "#FF7043" },
  Education: { emoji: "🎓", color: "#FFA726" },
  "Political Science": { emoji: "🏛️", color: "#7E57C2" },
};
const styleOf = (s: string) =>
  SUBJECT_STYLE[s] || { emoji: "📘", color: "#FFB300" };
// NEW DESIGN trial: the two purple subjects in other colours
const ND_STYLE: Record<string, { emoji: string; color: string }> = {
  "Social Science": { emoji: "🌍", color: "#FF8A65" },
  "Political Science": { emoji: "🏛️", color: "#EF5350" },
};
const isUrdu = (t: string) => /[؀-ۿ]/.test(t);

/** ⭐ My Important: the cards a student starred, for one class */
export default function BookmarksScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<RouteProp<RootStackParamList, "Bookmarks">>();
  const className = route.params?.className || "Class 10";
  const nd = useInNewDesign();
  const sOf = (s: string) => (nd && ND_STYLE[s]) || styleOf(s);
  const [items, setItems] = useState<Bookmark[] | null>(null);
  const [filter, setFilter] = useState("All");
  useUrduFonts(!!items?.some((b) => isUrdu(b.snippet + b.title)));

  useFocusEffect(
    useCallback(() => {
      let alive = true;
      getBookmarks(className).then((b) => alive && setItems(b));
      return () => {
        alive = false;
      };
    }, [className]),
  );

  const subjects = useMemo(
    () => Array.from(new Set((items || []).map((b) => b.subject))),
    [items],
  );
  // a subject whose last item was removed falls back to "All"
  const active = subjects.includes(filter) ? filter : "All";
  const shown = (items || []).filter(
    (b) => active === "All" || b.subject === active,
  );
  // group by chapter, in the order they were saved
  const groups = useMemo(() => {
    const map = new Map<string, Bookmark[]>();
    shown.forEach((b) =>
      map.set(b.chapterId, [...(map.get(b.chapterId) || []), b]),
    );
    return Array.from(map.values());
  }, [shown]);

  const open = (b: Bookmark) =>
    navigation.push("Solution", {
      chapterId: b.chapterId,
      chapterName: b.chapterName,
      className,
      jump: { section: b.section, sub: b.sub, cid: b.cid, title: b.title },
    });
  const remove = async (b: Bookmark) => {
    await removeBookmark(b.key);
    setItems((list) => (list || []).filter((x) => x.key !== b.key));
  };

  return (
    <ScreenWrapper showBackButton homeRoute={getHomeRoute(className)}>
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {nd ? (
          !!items?.length && (
            <ThemedText
              style={styles.sub}
            >{`${items.length} saved`}</ThemedText>
          )
        ) : (
          <View style={styles.header}>
            <LinearGradient
              colors={GOLD as any}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.badge}
            >
              <ThemedText style={styles.badgeStar}>⭐</ThemedText>
            </LinearGradient>
            <ThemedText style={styles.title}>My Imp. Questions</ThemedText>
            <ThemedText style={styles.sub}>
              {items && items.length > 0
                ? `${items.length} saved · ${className}`
                : className}
            </ThemedText>
          </View>
        )}

        {items && items.length === 0 && (
          <View style={styles.empty}>
            <ThemedText style={styles.emptyTitle}>Nothing saved yet</ThemedText>
            <ThemedText style={styles.emptyText}>
              Tap the ☆ on any topic or question in a chapter. It will be saved
              here, so you can revise just the important ones before your exam.
            </ThemedText>
          </View>
        )}

        {subjects.length > 1 && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.filterStrip}
            contentContainerStyle={styles.filters}
          >
            {["All", ...subjects].map((s) => {
              const on = s === active;
              return (
                <Pressable
                  key={s}
                  onPress={() => setFilter(s)}
                  style={[styles.filter, on && styles.filterOn]}
                >
                  <ThemedText
                    style={[styles.filterText, on && styles.filterTextOn]}
                  >
                    {s === "All" ? "All" : `${sOf(s).emoji} ${s}`}
                  </ThemedText>
                </Pressable>
              );
            })}
          </ScrollView>
        )}

        {groups.map((g) => {
          const first = g[0];
          const st = sOf(first.subject);
          return (
            <View key={first.chapterId} style={styles.group}>
              <View style={styles.groupHead}>
                <View style={[styles.dot, { backgroundColor: st.color }]} />
                <ThemedText
                  style={[
                    styles.groupTitle,
                    isUrdu(first.chapterName) && styles.urGroupTitle,
                  ]}
                  numberOfLines={1}
                >
                  {first.chapterName}
                </ThemedText>
                <ThemedText style={styles.groupSubject}>
                  {st.emoji} {first.subject}
                </ThemedText>
              </View>

              {g.map((b) => {
                const ur = isUrdu(b.snippet || b.title);
                return (
                  <Pressable
                    key={b.key}
                    onPress={() => open(b)}
                    style={({ pressed }) => [
                      styles.item,
                      pressed && { transform: [{ scale: 0.985 }] },
                    ]}
                  >
                    <LinearGradient
                      colors={GOLD as any}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 0, y: 1 }}
                      style={styles.accent}
                    />
                    <View style={styles.itemBody}>
                      <ThemedText
                        style={[styles.itemTitle, ur && styles.urItemTitle]}
                        numberOfLines={1}
                      >
                        {b.title}
                      </ThemedText>
                      {!!b.snippet && (
                        <ThemedText
                          style={[styles.snippet, ur && styles.urSnippet]}
                          numberOfLines={ur ? 2 : 3}
                        >
                          {b.snippet}
                        </ThemedText>
                      )}
                      <View style={styles.meta}>
                        <Feather
                          name="bookmark"
                          size={12}
                          color={JiguuColors.textSecondary}
                        />
                        <ThemedText style={styles.metaText}>
                          {b.tabLabel}
                        </ThemedText>
                        <Feather
                          name="chevron-right"
                          size={14}
                          color={JiguuColors.textSecondary}
                        />
                        <ThemedText style={styles.metaOpen}>Open</ThemedText>
                      </View>
                    </View>
                    <Pressable
                      onPress={() => remove(b)}
                      hitSlop={10}
                      style={styles.starBtn}
                      accessibilityLabel="Remove from My Imp. Questions"
                    >
                      <ThemedText style={styles.starOn}>★</ThemedText>
                    </Pressable>
                  </Pressable>
                );
              })}
            </View>
          );
        })}
      </ScrollView>
    </ScreenWrapper>
  );
}

const darkStyles = StyleSheet.create({
  content: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.lg,
    paddingBottom: Spacing["3xl"],
  },
  header: { alignItems: "center", marginBottom: Spacing.lg },
  badge: {
    width: 56,
    height: 56,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#FFB300",
    shadowOpacity: 0.6,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 10,
  },
  badgeStar: { fontSize: 26, lineHeight: 34 },
  title: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 22,
    lineHeight: 30,
    color: "#FFFFFF",
    marginTop: Spacing.sm,
  },
  sub: {
    fontFamily: "NotoSans_400Regular",
    fontSize: 13.5,
    lineHeight: 19,
    color: "#FFD54F",
    marginTop: 2,
  },
  empty: {
    alignItems: "center",
    paddingVertical: Spacing["2xl"],
    paddingHorizontal: Spacing.lg,
  },
  emptyTitle: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 18,
    lineHeight: 26,
    color: "#FFFFFF",
  },
  emptyText: {
    fontFamily: "NotoSans_400Regular",
    fontSize: 14,
    lineHeight: 21,
    color: JiguuColors.textSecondary,
    textAlign: "center",
    marginTop: Spacing.xs,
  },
  filterStrip: { flexGrow: 0, marginBottom: Spacing.md },
  filters: { gap: Spacing.sm },
  filter: {
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: JiguuColors.border,
  },
  filterOn: { borderColor: "#FFB300", backgroundColor: "rgba(255,179,0,0.15)" },
  filterText: {
    fontFamily: "NotoSans_600SemiBold",
    fontSize: 13,
    lineHeight: 18,
    color: JiguuColors.textSecondary,
  },
  filterTextOn: { color: "#FFD54F" },
  group: { marginBottom: Spacing.lg },
  groupHead: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    marginBottom: Spacing.sm,
  },
  dot: { width: 8, height: 8, borderRadius: 4 },
  groupTitle: {
    flex: 1,
    fontFamily: "NotoSans_700Bold",
    fontSize: 15,
    lineHeight: 21,
    color: "#FFFFFF",
  },
  urGroupTitle: {
    fontFamily: URDU_FONT,
    fontSize: 15,
    lineHeight: 32,
    writingDirection: "rtl",
  },
  groupSubject: {
    fontFamily: "NotoSans_400Regular",
    fontSize: 12,
    lineHeight: 16,
    color: JiguuColors.textSecondary,
  },
  item: {
    flexDirection: "row",
    alignItems: "stretch",
    backgroundColor: "#141A2B",
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
    borderColor: "rgba(255,213,79,0.18)",
    marginBottom: Spacing.sm,
    overflow: "hidden",
  },
  accent: { width: 4 },
  itemBody: {
    flex: 1,
    paddingVertical: Spacing.md,
    paddingLeft: Spacing.md,
    paddingRight: Spacing.xs,
  },
  itemTitle: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 14.5,
    lineHeight: 20,
    color: "#FFD54F",
  },
  urItemTitle: {
    fontFamily: URDU_FONT,
    fontSize: 15,
    lineHeight: 32,
    textAlign: "right",
    writingDirection: "rtl",
  },
  snippet: {
    fontFamily: "NotoSans_400Regular",
    fontSize: 14,
    lineHeight: 20,
    color: "#FFFFFF",
    marginTop: 2,
  },
  urSnippet: {
    fontFamily: URDU_FONT,
    fontSize: 14.5,
    lineHeight: 32,
    textAlign: "right",
    writingDirection: "rtl",
  },
  meta: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: Spacing.sm,
  },
  metaText: {
    flex: 1,
    fontFamily: "NotoSans_400Regular",
    fontSize: 12,
    lineHeight: 16,
    color: JiguuColors.textSecondary,
  },
  metaOpen: {
    fontFamily: "NotoSans_600SemiBold",
    fontSize: 12,
    lineHeight: 16,
    color: JiguuColors.textSecondary,
  },
  starBtn: {
    width: 44,
    alignItems: "center",
    justifyContent: "flex-start",
    paddingTop: Spacing.md,
  },
  starOn: { fontSize: 22, lineHeight: 26, color: "#FFC107" },
});
// NEW DESIGN trial: a light copy in the new design's light theme
const styles = ndStyles(darkStyles, ["badgeStar"]);
