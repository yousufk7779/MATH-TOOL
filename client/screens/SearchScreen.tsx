import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  View,
  ScrollView,
  Pressable,
  StyleSheet,
  TextInput,
  ActivityIndicator,
  Keyboard,
} from "react-native";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import Feather from "@expo/vector-icons/Feather";

import { ScreenWrapper } from "@/components/ScreenWrapper";
import { ThemedText } from "@/components/ThemedText";
import { JiguuColors, Spacing, BorderRadius } from "@/constants/theme";
import { RootStackParamList } from "@/navigation/RootStackNavigator";
import { getHomeRoute } from "@/utils/navigation-utils";
import { URDU_FONT, useUrduFonts } from "@/utils/urduFont";
import {
  SearchCard,
  SearchChapter,
  addRecentSearch,
  getRecentSearches,
  loadSearchIndex,
  normalise,
  searchIndex,
} from "@/utils/search";
import { ndStyles } from "@/new-design/lightStyles";
import { useInNewDesign } from "@/new-design/frameContext";
import { CARD_CYCLE, withAlpha } from "@/new-design/theme";

const ACCENT = ["#00C6FF", "#0072FF"];
const CLASSES = [
  "All",
  "Class 7",
  "Class 8",
  "Class 9",
  "Class 10",
  "Class 11",
  "Class 12",
];
const SUBJECT_EMOJI: Record<string, string> = {
  Mathematics: "🧮",
  Science: "🔬",
  "Social Science": "🌍",
  English: "📖",
  Urdu: "✒️",
  Physics: "⚛️",
  Chemistry: "🧪",
  Botany: "🌿",
  Zoology: "🐾",
  Education: "🎓",
  "Political Science": "🏛️",
};
const isUrdu = (t: string) => /[؀-ۿ]/.test(t);

/** Text with the searched words in gold */
function Highlight({
  text,
  words,
  style,
}: {
  text: string;
  words: string[];
  style: any;
}) {
  // Urdu: no colouring, so Nastaliq letters keep joining inside words
  if (!words.length || isUrdu(text)) return <ThemedText style={style}>{text}</ThemedText>;
  // match on the plain (lower-case) form, keep the original letters
  const lower = text.toLowerCase();
  const marks: [number, number][] = [];
  for (const w of words) {
    if (w.length < 2) continue;
    let i = lower.indexOf(w);
    while (i >= 0 && marks.length < 12) {
      marks.push([i, i + w.length]);
      i = lower.indexOf(w, i + w.length);
    }
  }
  if (!marks.length) return <ThemedText style={style}>{text}</ThemedText>;
  marks.sort((a, b) => a[0] - b[0]);
  const out: React.ReactNode[] = [];
  let at = 0;
  marks.forEach(([a, b], k) => {
    if (a < at) return;
    if (a > at) out.push(text.slice(at, a));
    out.push(
      <ThemedText key={k} style={styles.mark}>
        {text.slice(a, b)}
      </ThemedText>,
    );
    at = b;
  });
  out.push(text.slice(at));
  return <ThemedText style={style}>{out}</ThemedText>;
}

/** Search topics, questions and chapters of every class */
export default function SearchScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<RouteProp<RootStackParamList, "Search">>();
  const startClass = route.params?.className;
  const nd = useInNewDesign();
  const [cls, setCls] = useState(
    startClass && CLASSES.includes(startClass) ? startClass : "All",
  );
  const [query, setQuery] = useState("");
  const [debounced, setDebounced] = useState("");
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const [recent, setRecent] = useState<string[]>([]);
  const idxRef = useRef<Awaited<ReturnType<typeof loadSearchIndex>> | null>(
    null,
  );
  useUrduFonts(isUrdu(query));

  useEffect(() => {
    let alive = true;
    getRecentSearches().then((r) => alive && setRecent(r));
    loadSearchIndex()
      .then((idx) => {
        idxRef.current = idx;
        if (alive) setReady(true);
      })
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, []);

  // search a moment after typing stops
  useEffect(() => {
    const t = setTimeout(() => setDebounced(query), 140);
    return () => clearTimeout(t);
  }, [query]);

  const result = useMemo(
    () =>
      ready && idxRef.current
        ? searchIndex(idxRef.current, debounced, cls)
        : null,
    [ready, debounced, cls],
  );
  const words = useMemo(
    () => normalise(debounced).split(" ").filter(Boolean),
    [debounced],
  );

  const remember = () => {
    if (query.trim().length >= 2) addRecentSearch(query).then(setRecent);
  };
  const openChapter = (c: SearchChapter) => {
    remember();
    navigation.push("Solution", {
      chapterId: c.id,
      chapterName: c.name,
      className: c.cls,
    });
  };
  const openCard = (c: SearchCard) => {
    remember();
    navigation.push("Solution", {
      chapterId: c.chapter.id,
      chapterName: c.chapter.name,
      className: c.chapter.cls,
      jump: { section: c.section, sub: c.sub, cid: c.cid, title: c.title },
    });
  };

  const hasQuery = debounced.trim().length > 0;

  return (
    <ScreenWrapper
      showBackButton
      homeRoute={startClass ? getHomeRoute(startClass) : "ClassSelector"}
      focusLandscape
    >
      <View style={styles.top}>
        <LinearGradient
          colors={ACCENT as any}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.inputFrame}
        >
          <View style={styles.inputBox}>
            <Feather name="search" size={19} color="#7FD8FF" />
            <TextInput
              value={query}
              onChangeText={setQuery}
              onSubmitEditing={remember}
              placeholder="Search topics, questions, chapters"
              placeholderTextColor="rgba(255,255,255,0.45)"
              autoFocus
              autoCorrect={false}
              autoCapitalize="none"
              returnKeyType="search"
              style={[styles.input, isUrdu(query) && styles.urInput]}
            />
            {query.length > 0 && (
              <Pressable
                onPress={() => setQuery("")}
                hitSlop={10}
                accessibilityLabel="Clear search"
              >
                <Feather
                  name="x-circle"
                  size={18}
                  color={JiguuColors.textSecondary}
                />
              </Pressable>
            )}
          </View>
        </LinearGradient>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.chipStrip}
          contentContainerStyle={styles.chips}
          keyboardShouldPersistTaps="handled"
        >
          {CLASSES.map((c) => {
            const on = c === cls;
            return (
              <Pressable
                key={c}
                onPress={() => setCls(c)}
                style={[styles.chip, on && styles.chipOn]}
              >
                <ThemedText style={[styles.chipText, on && styles.chipTextOn]}>
                  {c === "All" ? "All Classes" : c}
                </ThemedText>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        onScrollBeginDrag={Keyboard.dismiss}
        showsVerticalScrollIndicator={false}
      >
        {failed ? (
          <ThemedText style={styles.hint}>
            Search could not start. Please close and open it again.
          </ThemedText>
        ) : !ready ? (
          <View style={styles.loading}>
            <ActivityIndicator color="#00C6FF" />
            <ThemedText style={styles.hint}>Getting search ready…</ThemedText>
          </View>
        ) : !hasQuery ? (
          <View>
            {recent.length > 0 && (
              <>
                <ThemedText style={styles.section}>Recent Searches</ThemedText>
                <View style={styles.recentWrap}>
                  {recent.map((r) => (
                    <Pressable
                      key={r}
                      onPress={() => setQuery(r)}
                      style={styles.recent}
                    >
                      <Feather
                        name="clock"
                        size={13}
                        color={JiguuColors.textSecondary}
                      />
                      <ThemedText
                        style={[
                          styles.recentText,
                          isUrdu(r) && styles.urRecent,
                        ]}
                      >
                        {r}
                      </ThemedText>
                    </Pressable>
                  ))}
                </View>
              </>
            )}
            <View style={styles.tips}>
              <ThemedText style={styles.tipsTitle}>
                Find any topic or question
              </ThemedText>
              <ThemedText style={styles.hint}>
                Type a word from a chapter, a topic or a question, for example:
                photosynthesis, Ohm's law, French Revolution, غالب
              </ThemedText>
            </View>
          </View>
        ) : result && result.total === 0 && result.chapters.length === 0 ? (
          <View style={styles.tips}>
            <ThemedText style={styles.tipsTitle}>
              No results for “{debounced.trim()}”
            </ThemedText>
            <ThemedText style={styles.hint}>
              Try a shorter word, check the spelling, or choose All Classes.
            </ThemedText>
          </View>
        ) : result ? (
          <View>
            {result.chapters.length > 0 && (
              <>
                <ThemedText style={styles.section}>Chapters</ThemedText>
                {result.chapters.map((c) => (
                  <Pressable
                    key={c.id}
                    onPress={() => openChapter(c)}
                    style={({ pressed }) => [
                      styles.chapterRow,
                      pressed && styles.pressed,
                    ]}
                  >
                    <ThemedText style={styles.chapterEmoji}>
                      {SUBJECT_EMOJI[c.subject] || "📘"}
                    </ThemedText>
                    <View style={{ flex: 1 }}>
                      <Highlight
                        text={c.name}
                        words={words}
                        style={[
                          styles.chapterName,
                          isUrdu(c.name) && styles.urName,
                        ]}
                      />
                      <ThemedText style={styles.meta}>
                        {c.cls} · {c.subject}
                      </ThemedText>
                    </View>
                    <Feather
                      name="chevron-right"
                      size={18}
                      color={JiguuColors.textSecondary}
                    />
                  </Pressable>
                ))}
              </>
            )}

            {result.cards.length > 0 && (
              <>
                <ThemedText style={styles.section}>
                  Topics and Questions ·{" "}
                  {result.total > result.cards.length
                    ? `${result.cards.length} of ${result.total}`
                    : result.total}
                </ThemedText>
                {result.cards.map((c, i) => {
                  const ur = isUrdu(c.title + c.text);
                  const tint = CARD_CYCLE[i % CARD_CYCLE.length];
                  return (
                    <Pressable
                      key={`${c.chapter.id}-${c.section}-${c.sub}-${c.cid}-${i}`}
                      onPress={() => openCard(c)}
                      style={({ pressed }) => [
                        styles.card,
                        // NEW DESIGN trial: each card its own thin border and faint tint (cycled,
                        // so no two neighbouring cards look alike)
                        nd && {
                          borderColor: withAlpha(tint, 0.75),
                          backgroundColor: withAlpha(tint, 0.07),
                        },
                        pressed && styles.pressed,
                      ]}
                    >
                      {!!c.title && (
                        <Highlight
                          text={c.title}
                          words={words}
                          style={[styles.cardTitle, ur && styles.urCardTitle]}
                        />
                      )}
                      {!!c.text && (
                        <Highlight
                          text={c.text}
                          words={words}
                          style={[styles.cardText, ur && styles.urCardText]}
                        />
                      )}
                      <View style={styles.metaRow}>
                        <ThemedText style={styles.meta} numberOfLines={1}>
                          {SUBJECT_EMOJI[c.chapter.subject] || "📘"}{" "}
                          {c.chapter.cls} · {c.chapter.subject} ·{" "}
                        </ThemedText>
                        <ThemedText
                          style={[
                            styles.meta,
                            styles.metaChapter,
                            isUrdu(c.chapter.name) && styles.urMeta,
                          ]}
                          numberOfLines={1}
                        >
                          {c.chapter.name}
                        </ThemedText>
                        <ThemedText style={styles.kind}>
                          {c.section === "overview" ? "Topic" : "Question"}
                        </ThemedText>
                      </View>
                    </Pressable>
                  );
                })}
              </>
            )}
          </View>
        ) : null}
      </ScrollView>
    </ScreenWrapper>
  );
}

const darkStyles = StyleSheet.create({
  top: { paddingHorizontal: Spacing.lg, paddingTop: Spacing.md },
  inputFrame: { borderRadius: BorderRadius.lg, padding: 1.5 },
  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
    backgroundColor: "#121A2E",
    borderRadius: BorderRadius.lg - 1.5,
    paddingHorizontal: Spacing.md,
    minHeight: 50,
  },
  input: {
    flex: 1,
    color: "#FFFFFF",
    fontFamily: "NotoSans_400Regular",
    fontSize: 16,
    paddingVertical: 10,
  },
  urInput: {
    fontFamily: URDU_FONT,
    textAlign: "right",
    writingDirection: "rtl",
  },
  chipStrip: { flexGrow: 0, marginTop: Spacing.md },
  chips: { gap: Spacing.sm, paddingBottom: Spacing.sm },
  chip: {
    paddingVertical: 6,
    paddingHorizontal: 13,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: JiguuColors.border,
  },
  chipOn: { borderColor: "#00C6FF", backgroundColor: "rgba(0,198,255,0.15)" },
  chipText: {
    fontFamily: "NotoSans_600SemiBold",
    fontSize: 13,
    lineHeight: 18,
    color: JiguuColors.textSecondary,
  },
  chipTextOn: { color: "#7FD8FF" },
  content: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing["3xl"] },
  loading: {
    alignItems: "center",
    paddingVertical: Spacing["2xl"],
    gap: Spacing.sm,
  },
  section: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 13,
    lineHeight: 18,
    color: JiguuColors.textSecondary,
    marginTop: Spacing.lg,
    marginBottom: Spacing.sm,
    letterSpacing: 0.3,
  },
  recentWrap: { flexDirection: "row", flexWrap: "wrap", gap: Spacing.sm },
  recent: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: BorderRadius.full,
    backgroundColor: "#141A2B",
    borderWidth: 1,
    borderColor: JiguuColors.border,
  },
  recentText: {
    fontFamily: "NotoSans_400Regular",
    fontSize: 13.5,
    lineHeight: 19,
    color: "#FFFFFF",
  },
  urRecent: { fontFamily: URDU_FONT, lineHeight: 28 },
  tips: {
    alignItems: "center",
    paddingVertical: Spacing["2xl"],
    paddingHorizontal: Spacing.md,
  },
  tipsTitle: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 16,
    lineHeight: 22,
    color: "#FFFFFF",
    textAlign: "center",
  },
  hint: {
    fontFamily: "NotoSans_400Regular",
    fontSize: 13.5,
    lineHeight: 20,
    color: JiguuColors.textSecondary,
    textAlign: "center",
    marginTop: Spacing.xs,
  },
  chapterRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
    backgroundColor: "#141A2B",
    borderWidth: 1,
    borderColor: "rgba(0,198,255,0.25)",
    marginBottom: Spacing.sm,
  },
  chapterEmoji: { fontSize: 22, lineHeight: 30 },
  chapterName: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 15,
    lineHeight: 21,
    color: "#FFFFFF",
  },
  urName: {
    fontFamily: URDU_FONT,
    fontSize: 15,
    lineHeight: 32,
    writingDirection: "rtl",
  },
  card: {
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
    backgroundColor: "#141A2B",
    borderWidth: 1,
    borderColor: JiguuColors.border,
    marginBottom: Spacing.sm,
  },
  pressed: { transform: [{ scale: 0.985 }], opacity: 0.9 },
  cardTitle: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 14.5,
    lineHeight: 20,
    color: "#7FD8FF",
  },
  urCardTitle: {
    fontFamily: URDU_FONT,
    fontSize: 15,
    lineHeight: 32,
    textAlign: "right",
    writingDirection: "rtl",
  },
  cardText: {
    fontFamily: "NotoSans_400Regular",
    fontSize: 14,
    lineHeight: 20,
    color: "#FFFFFF",
    marginTop: 2,
  },
  urCardText: {
    fontFamily: URDU_FONT,
    fontSize: 14.5,
    lineHeight: 32,
    textAlign: "right",
    writingDirection: "rtl",
  },
  mark: { color: "#FFD54F", fontFamily: "NotoSans_700Bold" },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: Spacing.sm,
  },
  meta: {
    fontFamily: "NotoSans_400Regular",
    fontSize: 12,
    lineHeight: 16,
    color: JiguuColors.textSecondary,
  },
  metaChapter: { flex: 1 },
  urMeta: { fontFamily: URDU_FONT, lineHeight: 24 },
  kind: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 11,
    lineHeight: 15,
    color: "#7FD8FF",
    marginLeft: Spacing.sm,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: BorderRadius.full,
    backgroundColor: "rgba(0,198,255,0.12)",
    overflow: "hidden",
  },
});
// NEW DESIGN trial: a light copy in the new design's light theme
const styles = ndStyles(darkStyles, []);
