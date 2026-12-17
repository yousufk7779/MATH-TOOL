import React, { memo, useState, useCallback, useEffect, useRef } from "react";
import {
  StyleSheet,
  View,
  ScrollView,
  Pressable,
  TouchableOpacity,
  useWindowDimensions,
  Modal,
  Animated,
  ActivityIndicator,
  AppState,
  PixelRatio,
  Platform,
} from "react-native";
import { useRoute, RouteProp, useFocusEffect } from "@react-navigation/native";
import Feather from "@expo/vector-icons/Feather";
import RenderHtml, { defaultSystemFonts } from "react-native-render-html";
import { WebView } from "react-native-webview";
import {
  URDU_FONT,
  URDU_FONT_BOLD,
  URDU_OPTION_LETTERS,
  getUrduFontUris,
  isUrduChapter,
  toUrduDigits,
  urduTextBox,
  useUrduFonts,
} from "@/utils/urduFont";
import { LinearGradient } from "expo-linear-gradient";

import { ScreenWrapper } from "@/components/ScreenWrapper";
import { ThemedText } from "@/components/ThemedText";
import { EmptyState } from "@/components/EmptyState";
import { ZoomableScrollView } from "@/components/ZoomableScrollView";
import { HtmlImage } from "@/components/HtmlImage";

import {
  JiguuColors,
  Spacing,
  Typography,
  BorderRadius,
} from "@/constants/theme";
import { RootStackParamList } from "@/navigation/RootStackNavigator";
import { getChapter, getChapterGradient } from "@/data/chapters";
import type { ChapterContent } from "@/data/types";
import { useChapterContent } from "@/data/contentStore";
import { getHomeRoute } from "@/utils/navigation-utils";
import { ListenPlayer, ListenSpacer } from "@/components/ListenPlayer";
import { useIsLandscape } from "@/hooks/useIsLandscape";
import { pageBookmarks, toggleBookmark } from "@/utils/bookmarks";
import { loadFontSize, useFontSize } from "@/utils/font-size";
// NEW DESIGN trial: its light theme recolours the (dark) chapter page at render time; content unchanged
import {
  isNdLight,
  ndBg,
  ndBorder,
  ndStyles,
  ndText,
} from "@/new-design/lightStyles";
import { LIGHT_PAGE_CSS, LIGHT_PAGE_JS } from "@/new-design/lightPage";
import { SQRT_BAR_JS } from "@/utils/sqrtBar";
import { PAGE_HEIGHT_JS } from "@/new-design/pageHeight";
import { useInNewDesign } from "@/new-design/frameContext";
import { designStore } from "@/new-design/prefs";
// NEW DESIGN trial: tab pills are fixed-size, so the phone's font setting does not enlarge them
const ndTabs = () => designStore.get() === "new";
import {
  addMistakes,
  chapterMcqToQuestion,
  classOfChapter,
  subjectOfChapter,
} from "@/utils/mistake-book";
import {
  playCard,
  stop as stopListening,
  warmUpTts,
  subscribeTts,
  getTtsState,
  isMathsChapter,
  isNumericalScienceChapter,
} from "@/utils/tts";

type SolutionRouteProp = RouteProp<RootStackParamList, "Solution">;

type SectionType = "overview" | "exercises" | "mcq";

const HtmlText = memo(
  ({
    html,
    style,
    chapterId,
  }: {
    html: string;
    style?: any;
    chapterId?: string;
  }) => {
    const { width } = useWindowDimensions();

    // Detect justification and boldness from styles
    const stylesArr = Array.isArray(style) ? style : [style];
    const isBold = false;
    const isJustified = stylesArr.some((s) => s?.textAlign === "justify");

    const cid = chapterId || "";
    const isMath =
      !cid.startsWith("sci-") &&
      !cid.match(/^c[789]-sci-/) &&
      !cid.startsWith("sst-") &&
      !cid.startsWith("eng-");

    // Urdu chapters: Nastaliq font, right-to-left, and taller lines (Nastaliq needs about 2× the font size).
    const isUrdu = isUrduChapter(cid);
    const flat = StyleSheet.flatten(style) || {};
    const urduSize = ((flat as any).fontSize || 16) - 2;
    const align = isUrdu ? "right" : isJustified ? "justify" : "left";

    const baseStyle = {
      ...Typography.body,
      lineHeight: isJustified ? 26 : 24, // 1.6x line-height for science/math
      color: ndText(JiguuColors.textPrimary),
      fontFamily: "NotoSans_400Regular",
      textAlign: isJustified ? ("justify" as const) : ("left" as const),
      ...flat,
      ...(isUrdu
        ? {
            fontFamily: URDU_FONT,
            textAlign: "right" as const,
            writingDirection: "rtl" as const,
            fontSize: urduSize,
            lineHeight: Math.round(urduSize * 2.4),
          }
        : {}),
    };

    const systemFonts = [...defaultSystemFonts, "NotoSans_400Regular", URDU_FONT, URDU_FONT_BOLD];
    const boldFont = isUrdu ? URDU_FONT_BOLD : "NotoSans_700Bold";
    const textFont = isUrdu ? URDU_FONT : "NotoSans_400Regular";

    const tagsStyles: any = {
      b: { fontFamily: boldFont },
      strong: { fontFamily: boldFont },
      p: {
        textAlign: align,
        marginBottom: Spacing.sm,
      },
      div: {
        textAlign: align,
        maxWidth: width - 32,
      },
      li: { textAlign: align },
      span: {
        fontFamily: textFont,
        textAlign: align,
      },
      sup: { fontSize: 12, lineHeight: 16 },
      sub: { fontSize: 12, lineHeight: 16 },
      View: { flexDirection: "column" },
      Text: {
        color: ndText(JiguuColors.textPrimary),
        fontFamily: textFont,
      },
      webview: { flex: 1, height: 250, marginVertical: 10 },
    };

    const renderers = {
      img: ({ tnode }: any) => {
        const src = tnode?.attributes?.src || "";
        const alt = tnode?.attributes?.alt || "";
        if (!src) return null;
        return (
          <HtmlImage
            src={src}
            alt={alt}
            containerWidth={width - 48}
          />
        );
      },
      webview: ({ tnode }: any) => {
        // Extract inner HTML from the custom tag
        const htmlContent = tnode.init.domNode.children[0]?.data || "";
        return (
          <View
            style={{
              height: 250,
              width: width - 32,
              marginVertical: 10,
              borderRadius: 8,
              overflow: "hidden",
            }}
          >
            <WebView
              originWhitelist={["*"]}
              source={{
                html: `
                <html>
                  <head>
                    <meta name="viewport" content="width=device-width, initial-scale=1.0">
                    <style>
                      body { 
                        background-color: transparent; 
                        color: white; 
                        font-family: sans-serif; 
                        margin: 0; 
                        padding: 10px;
                      }
                      table { 
                        width: 100%; 
                        border-collapse: collapse; 
                        border: 1px solid white; 
                      }
                      th, td { 
                        border: 1px solid white; 
                        padding: 8px; 
                        text-align: center; 
                        font-size: 12px;
                      }
                      th { 
                        background-color: #FFA726; 
                        color: black; 
                      }
                    </style>
                    ${isNdLight() ? LIGHT_PAGE_CSS : ""}
                  </head>
                  <body>${htmlContent}</body>
                </html>
              `,
              }}
              injectedJavaScript={isNdLight() ? LIGHT_PAGE_JS : undefined}
              style={{ backgroundColor: "transparent" }}
              scrollEnabled={true}
            />
          </View>
        );
      },
    };

    return (
      <RenderHtml
        contentWidth={width}
        source={{ html }}
        baseStyle={{
          ...baseStyle,
          margin: 0,
          padding: 0,
        }}
        systemFonts={systemFonts}
        defaultTextProps={{ selectable: false }}
        tagsStyles={tagsStyles}
        renderers={renderers as any}
        renderersProps={{
          img: {
            enableExperimentalPercentWidth: true,
          },
        }}
      />
    );
  },
  (prevProps, nextProps) => {
    return (
      prevProps.html === nextProps.html &&
      JSON.stringify(prevProps.style) === JSON.stringify(nextProps.style)
    );
  },
);

interface TabButtonProps {
  title: string;
  isActive: boolean;
  onPress: () => void;
  gradient: string[];
  textStyle?: any;
  /** Urdu (Nastaliq): fixed size, no auto-shrink (auto-fit shrinks tall Nastaliq labels to a few pixels). */
  urdu?: boolean;
}

const TabButton = memo(
  ({ title, isActive, onPress, gradient, textStyle, urdu }: TabButtonProps) => {
    const isGlossy =
      gradient[0] === "#FFA726" ||
      gradient[0] === "#7CFF00" ||
      gradient[0] === "#FF4DA6" ||
      gradient[0] === "#FF1744" ||
      gradient[0] === "#43A047";
    return (
      <Pressable
        style={({ pressed }) => [styles.tabButton, pressed && { opacity: 0.8 }]}
        onPress={onPress}
      >
        {isActive ? (
          <View style={styles.tabButtonWrapper}>
            <LinearGradient
              colors={gradient as any}
              start={{ x: 0.5, y: 0 }}
              end={{ x: 0.5, y: 1 }}
              style={styles.tabButtonGradient}
            >
              <ThemedText
                style={[styles.tabText, styles.tabTextActive, textStyle]}
                numberOfLines={1}
                adjustsFontSizeToFit={!urdu}
                minimumFontScale={0.75}
                maxFontSizeMultiplier={urdu || ndTabs() ? 1 : 1.12}
              >
                {title}
              </ThemedText>
            </LinearGradient>
            {isGlossy && <View style={styles.glossOverlay} />}
          </View>
        ) : (
          <ThemedText
            // NEW DESIGN trial: an inactive tab's white label turns dark in its light theme
            style={[
              styles.tabText,
              textStyle,
              isNdLight() && { color: ndText("#FFFFFF") },
            ]}
            numberOfLines={1}
            adjustsFontSizeToFit={!urdu}
            minimumFontScale={0.75}
            maxFontSizeMultiplier={urdu || ndTabs() ? 1 : 1.12}
          >
            {title}
          </ThemedText>
        )}
      </Pressable>
    );
  },
);

interface SubTabButtonProps {
  title: string;
  isActive: boolean;
  onPress: () => void;
  gradient: string[];
  textStyle?: any;
  /** Share the row width equally with the other tabs (used when there are 4 or fewer tabs). */
  fill?: boolean;
  /** Tighter padding and a slightly smaller label (used when 4 tabs share the row). */
  compact?: boolean;
  /** Reports the tab's position inside the scrolling tab bar (5+ tabs), so the active tab can be scrolled into view. */
  onLayout?: (e: any) => void;
  /** Urdu (Nastaliq) label: fixed size, no auto-shrinking, tab sized by its text. */
  urdu?: boolean;
}

const SubTabButton = memo(
  ({
    title,
    isActive,
    onPress,
    gradient,
    textStyle,
    fill,
    compact,
    onLayout,
    urdu,
  }: SubTabButtonProps) => {
    if (urdu) {
      // Nastaliq is tall: auto-fit shrank these labels to a few pixels inside the 42px bar,
      // and the percentage-sized gradient had no width to fill inside the scrolling row.
      // Here the label keeps a fixed size and the gradient sits behind it as an absolute fill.
      return (
        <Pressable
          style={({ pressed }) => [
            styles.subTabButton,
            styles.urduSubTab,
            fill && styles.subTabButtonFill,
            pressed && { opacity: 0.8 },
          ]}
          onPress={onPress}
          onLayout={onLayout}
        >
          {isActive && (
            <LinearGradient
              colors={gradient as any}
              start={{ x: 0.5, y: 0 }}
              end={{ x: 0.5, y: 1 }}
              style={StyleSheet.absoluteFill}
            />
          )}
          <ThemedText
            style={[
              styles.tabText,
              textStyle,
              styles.urduSubTabText,
              !isActive && isNdLight() && { color: ndText("#FFFFFF") },
              isActive && styles.tabTextActive,
            ]}
            numberOfLines={1}
            maxFontSizeMultiplier={ndTabs() ? 1 : 1.1}
          >
            {/* A label starting with Nastaliq ک / گ: its stroke reaches past the right (start) edge of the text box,
                where Android cuts it. No-break spaces on both sides give it room and keep the label centred. */}
            {/^[کگ]/.test(title) ? "\u00A0\u00A0\u00A0\u00A0" + title + "\u00A0\u00A0\u00A0\u00A0" : title}
          </ThemedText>
        </Pressable>
      );
    }
    const isGlossy =
      gradient[0] === "#FFA726" ||
      gradient[0] === "#7CFF00" ||
      gradient[0] === "#FF4DA6" ||
      gradient[0] === "#FF1744" ||
      gradient[0] === "#43A047";
    const labelStyle = compact ? styles.tabTextCompact : null;
    return (
      <Pressable
        style={({ pressed }) => [
          styles.subTabButton,
          fill && styles.subTabButtonFill,
          compact && styles.subTabButtonCompact,
          pressed && { opacity: 0.8 },
        ]}
        onPress={onPress}
        onLayout={onLayout}
      >
        {isActive ? (
          <View style={styles.tabButtonWrapper}>
            <LinearGradient
              colors={gradient as any}
              start={{ x: 0.5, y: 0 }}
              end={{ x: 0.5, y: 1 }}
              style={[styles.tabButtonGradient, compact && styles.tabButtonGradientCompact]}
            >
              <ThemedText
                style={[
                  styles.tabText,
                  styles.tabTextActive,
                  textStyle,
                  labelStyle,
                ]}
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.78}
                maxFontSizeMultiplier={ndTabs() ? 1 : 1.12}
              >
                {title}
              </ThemedText>
            </LinearGradient>
            {isGlossy && <View style={styles.glossOverlay} />}
          </View>
        ) : (
          <ThemedText
            style={[
              styles.tabText,
              textStyle,
              labelStyle,
              isNdLight() && { color: ndText("#FFFFFF") },
            ]}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.78}
            maxFontSizeMultiplier={ndTabs() ? 1 : 1.12}
          >
            {title}
          </ThemedText>
        )}
      </Pressable>
    );
  },
);

interface SubSectionProps {
  title: string;
  isActive: boolean;
  onPress: () => void;
}

// Loads the chapter's content file (assets/content) first, then shows the screen.
// A chapter opened before is already in memory and appears instantly.
function SolutionScreen() {
  const route = useRoute<SolutionRouteProp>();
  const { chapterId, className } = route.params;
  const { loading, data } = useChapterContent(chapterId);
  // read the saved font size while the chapter loads, so the page opens at that size
  useEffect(() => {
    loadFontSize();
  }, []);
  if (loading) {
    return (
      <ScreenWrapper showBackButton urdu={isUrduChapter(chapterId)} homeRoute={getHomeRoute(className, chapterId)}>
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
          <ActivityIndicator size="large" color={getChapterGradient(chapterId)[0]} />
        </View>
      </ScreenWrapper>
    );
  }
  return <SolutionScreenInner key={chapterId} chapterData={data} />;
}

function SolutionScreenInner({ chapterData }: { chapterData: ChapterContent | undefined }) {
  const route = useRoute<SolutionRouteProp>();
  // landscape: slimmer tab rows, so more of the short screen is left for reading (Urdu keeps its tall tabs)
  const land = useIsLandscape();
  const { chapterId, className } = route.params;
  const scrollViewRef = useRef<any>(null);
  // Aa font size (one app-wide setting) and where the page is scrolled to, so a size change keeps the reading spot
  const fontLevel = useFontSize();
  const scrollYRef = useRef(0);
  const onKeepY = useCallback((y: number) => {
    scrollViewRef.current?.scrollTo({ y: Math.max(0, y), animated: false });
  }, []);
  const bmRef = useRef<any>(null);
  // a bookmarked card was found on the page: scroll to it once the page has its full height
  const onCardY = useCallback((y: number) => {
    jumpRef.current = null;
    setTimeout(() => scrollViewRef.current?.scrollTo({ y: Math.max(0, y - 12), animated: true }), 700);
  }, []);
  const shakeAnimRefs = useRef<Record<string, Animated.Value>>({});
  // Scrolling exercise tab bar (5+ tabs): positions of each tab, used to bring the active tab into view.
  const subTabScrollRef = useRef<any>(null);
  const subTabLayoutsRef = useRef<Record<string, { x: number; width: number }>>({});
  const { width: screenWidth } = useWindowDimensions();

  // opened from "My Important": start on the card's tab, then scroll to the card
  const jumpParam = (route.params as any)?.jump as
    | { section: SectionType; sub?: string; cid: number; title?: string }
    | undefined;
  const jumpRef = useRef(jumpParam || null);
  const [activeSection, setActiveSection] = useState<SectionType>(jumpParam?.section || "overview");
  const [mountedSections, setMountedSections] = useState<
    Record<string, boolean>
  >({ overview: true });
  const [activeSubSection, setActiveSubSection] = useState<string>(jumpParam?.sub || "");
  const [mountedSubSections, setMountedSubSections] = useState<
    Record<string, boolean>
  >({});

  const [mcqAnswers, setMcqAnswers] = useState<Record<string, string>>({});
  const [shuffledOptions, setShuffledOptions] = useState<
    Record<string, string[]>
  >({});
  const [showResultDialog, setShowResultDialog] = useState(false);
  const [quizId, setQuizId] = useState(0);

  const chapter = React.useMemo(() => getChapter(chapterId), [chapterId]);
  // a wrong answer in the MCQ tab goes into My Mistake Book (Class 7–12)
  const saveMcqMistake = useCallback(
    (mcq: any) => {
      const cls = classOfChapter(chapterId);
      if (!cls) return;
      const q = chapterMcqToQuestion(mcq, chapterId, chapter?.name || "");
      if (q) addMistakes(cls, [{ subject: subjectOfChapter(chapterId), q }]);
    },
    [chapterId, chapter],
  );
  const chapterGradient = React.useMemo(
    () => getChapterGradient(chapterId),
    [chapterId],
  );
  // NEW DESIGN trial: in its light theme the chapter colour is darkened (same hue) to read on white
  const accentColor = ndText(chapterGradient[0]);

  // Listen button: stop reading when the tab changes, the app goes to the background or the screen closes
  const listenEnabled = !isMathsChapter(chapterId);
  // get the voice ready shortly after the chapter opens, so the first tap speaks at once
  useEffect(() => {
    if (!listenEnabled) return;
    const t = setTimeout(() => warmUpTts(isUrduChapter(chapterId) ? "ur" : "en"), 700);
    return () => clearTimeout(t);
  }, [listenEnabled, chapterId]);
  useEffect(() => {
    stopListening();
  }, [activeSection, activeSubSection]);
  useEffect(() => {
    const sub = AppState.addEventListener("change", (s) => {
      if (s !== "active") stopListening();
    });
    return () => {
      sub.remove();
      stopListening();
    };
  }, []);

  const hasExercises = React.useMemo(() => {
    return (
      (chapterData?.exercises && chapterData.exercises.length > 0) ||
      (chapterData?.htmlExercises && Object.keys(chapterData.htmlExercises).length > 0)
    );
  }, [chapterData]);

  const isScienceSection =
    chapterId.startsWith("sci-") || !!chapterId.match(/^c[789]-sci-/);
  const isMathSection =
    !isScienceSection &&
    !chapterId.startsWith("sst-") &&
    !chapterId.startsWith("eng-");
  const isSeniorClass =
    className === "Class 11" ||
    className === "Class 12" ||
    (typeof className === "string" &&
      (className.includes("Class 11") || className.includes("Class 12"))) ||
    chapterId.startsWith("c11-") ||
    chapterId.startsWith("c12-") ||
    // Class 10 English (JKBOSE Tulip Book-X) deliberately mirrors the Class 11 English chapter layout:
    // "Reference / Q & A / MCQs" tabs, MCQs tab only when MCQs exist, options kept in order.
    chapterId.startsWith("c10-eng-") ||
    // Class 9 English replicates Class 10 English exactly
    chapterId.startsWith("c9-eng-") ||
    // Class 8 English: same layout
    chapterId.startsWith("c8-eng-") ||
    // Class 7 English: same layout
    chapterId.startsWith("c7-eng-") ||
    // Urdu follows the same Reference / Q & A / MCQs layout (options kept in order)
    isUrduChapter(chapterId);

  const isEnglishChapter = /^c(7|8|9|10|11|12)-eng-/.test(chapterId);
  // Urdu chapters: Nastaliq font (loaded on demand), right-to-left labels
  const isUrdu = isUrduChapter(chapterId);
  const urduReady = useUrduFonts(isUrdu);
  const urduLabelStyle = {
    fontFamily: URDU_FONT,
    writingDirection: "rtl" as const,
    textAlign: "right" as const,
    lineHeight: 32,
  };
  // Urdu main tabs (حوالہ / سوال و جواب / معروضی سوالات): as large as the narrowest label ("معروضی سوالات", ~6.1× the
  // font size wide) allows in a third of the tab bar — about 14px on 360px-wide phones, 16–17px on wider ones.
  const mainTabFont = Math.max(13, Math.min(17, Math.floor(((screenWidth - 24 - 16) / 3 - 16) / 6.1)));
  // English and Urdu chapters: strip Android font padding so tab labels sit exactly in the vertical centre
  const hwTitleStyle = {
    fontFamily: isUrdu ? URDU_FONT : "NotoSans_400Regular",
    color: "#fff",
    ...(isEnglishChapter || isUrdu ? { includeFontPadding: false, textAlignVertical: "center" as const } : {}),
    ...(isUrdu ? urduTextBox(mainTabFont, Math.round(mainTabFont * 2), 1.2, 0.45) : {}),
  };

  // Aa font size: native text on the page grows/shrinks with the chosen size (normal = unchanged)
  const fz = <T extends { fontSize?: number; lineHeight?: number }>(s: T): T =>
    fontLevel === 1
      ? s
      : {
          ...s,
          ...(s.fontSize ? { fontSize: Math.round(s.fontSize * fontLevel * 10) / 10 } : {}),
          ...(s.lineHeight ? { lineHeight: Math.round(s.lineHeight * fontLevel) } : {}),
        };
  const scaledBody = fz({
    ...Typography.body,
    fontFamily: "NotoSans_400Regular",
    ...(isScienceSection || isMathSection
      ? { textAlign: "justify" as const, lineHeight: 26 }
      : { lineHeight: 24 }),
  });
  const scaledH3 = fz({
    ...Typography.h3,
    fontFamily: "NotoSans_400Regular",
    ...(isScienceSection || isMathSection
      ? { textAlign: "justify" as const }
      : {}),
  });
  const scaledH4 = fz({
    ...Typography.h4,
    fontFamily: "NotoSans_400Regular",
    ...(isScienceSection || isMathSection
      ? { textAlign: "justify" as const }
      : {}),
  });
  const scaledButton = { ...Typography.button, fontFamily: "NotoSans_700Bold" };
  const scaledQuestionTitle = fz({
    ...Typography.h4,
    fontFamily: "NotoSans_400Regular",
    ...(isScienceSection || isMathSection
      ? { textAlign: "justify" as const, lineHeight: 28 }
      : { lineHeight: 24 }),
  });
  const scaledSmall = fz({
    ...Typography.small,
    fontFamily: "NotoSans_400Regular",
    ...(isScienceSection || isMathSection
      ? { textAlign: "justify" as const, lineHeight: 22 }
      : { lineHeight: 20 }),
  });
  const scaledMcqQuestionTitle = fz({
    ...Typography.body,
    fontFamily: "NotoSans_400Regular",
    fontSize: 16,
    lineHeight: 22,
    textAlign: "justify" as const,
  });
  const scaledMcqOptionText = fz({
    ...Typography.small,
    fontFamily: "NotoSans_400Regular",
    fontSize: 14,
    lineHeight: 20,
    textAlign: "justify" as const,
  });

  const exerciseSubSections = React.useMemo(() => {
    const subs: string[] = [];
    if (chapterData?.exercises && chapterData.exercises.length > 0) {
      subs.push(...chapterData.exercises.map((ex: any) => ex.id));
    }
    if (chapterData?.htmlExercises && typeof chapterData.htmlExercises === "object") {
      subs.push(...Object.keys(chapterData.htmlExercises));
    }
    if (chapterData?.examples && chapterData.examples.length > 0) {
      subs.push("examples");
    }
    if (chapterData?.theorems && chapterData.theorems.length > 0) {
      subs.push("theorems");
    }
    return Array.from(new Set(subs));
  }, [chapterData]);

  // Multi-part chapters: exercises tagged with `part` ("Part - I", "Part - II", …) get a full-width
  // Part tab row; the sub-tab row below it then lists only the active part's exercises.
  const exerciseParts = React.useMemo(() => {
    const parts: string[] = [];
    chapterData?.exercises?.forEach((ex: any) => {
      if (ex.part && !parts.includes(ex.part)) parts.push(ex.part);
    });
    return parts.length > 1 ? parts : [];
  }, [chapterData]);
  const [activePart, setActivePart] = useState<string>("");
  // opened at a bookmarked card inside a multi-part chapter: show that card's Part
  useEffect(() => {
    if (!jumpParam?.sub || exerciseParts.length === 0) return;
    const part = chapterData?.exercises?.find((ex: any) => ex.id === jumpParam.sub)?.part;
    if (part) setActivePart(part);
  }, [exerciseParts]); // eslint-disable-line react-hooks/exhaustive-deps
  const currentPart = exerciseParts.includes(activePart) ? activePart : exerciseParts[0] || "";
  const subsForPart = useCallback(
    (part: string) =>
      exerciseParts.length === 0
        ? exerciseSubSections
        : exerciseSubSections.filter(
            (sub) => chapterData?.exercises?.find((ex: any) => ex.id === sub)?.part === part,
          ),
    [exerciseParts, exerciseSubSections, chapterData],
  );
  const visibleSubSections = React.useMemo(
    () => subsForPart(currentPart),
    [subsForPart, currentPart],
  );

  const generateShuffledOptions = useCallback(() => {
    if (!chapterData?.mcqs) return;
    const newShuffled: Record<string, string[]> = {};
    chapterData.mcqs.forEach((mcq: any) => {
      const options = [...mcq.options];
      const hasLabels = options.some((opt: string) => /^[A-D]\)/i.test(opt.trim()));
      // ONLY shuffle options if it is NOT a Maths/Science chapter and NOT senior class and NOT already labeled A), B), C), D)
      if (!isMathSection && !isScienceSection && !isSeniorClass && !hasLabels) {
        for (let i = options.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [options[i], options[j]] = [options[j], options[i]];
        }
      }
      newShuffled[mcq.id] = options;
    });
    setShuffledOptions(newShuffled);
  }, [chapterData, isMathSection, isScienceSection, isSeniorClass]);

  const resetMCQs = useCallback(() => {
    setQuizId((prev) => prev + 1);
    setMcqAnswers({});
    setShowResultDialog(false);
    generateShuffledOptions();
  }, [generateShuffledOptions]);

  const handleSectionChange = useCallback(
    (section: SectionType) => {
      // Instant state updates for visual feedback
      setActiveSection(section);

      // Batch setting mounted sections to avoid multiple renders
      setMountedSections((prev) =>
        prev[section] ? prev : { ...prev, [section]: true },
      );

      if (section === "exercises" && visibleSubSections.length > 0) {
        const first = visibleSubSections[0];
        setActiveSubSection(first);
        setMountedSubSections((prev) =>
          prev[first] ? prev : { ...prev, [first]: true },
        );
      }

      if (section === "mcq") {
        resetMCQs();
      } else {
        // Use requestAnimationFrame for smoother, more native scroll response
        requestAnimationFrame(() => {
          scrollViewRef.current?.scrollTo({ y: 0, animated: false });
        });
      }
    },
    [resetMCQs, visibleSubSections, activeSubSection],
  );

  const handleSubSectionChange = useCallback((sub: string) => {
    setActiveSubSection(sub);
    setMountedSubSections((prev) =>
      prev[sub] ? prev : { ...prev, [sub]: true },
    );
    requestAnimationFrame(() => {
      scrollViewRef.current?.scrollTo({ y: 0, animated: false });
    });
  }, []);

  // Switching Part opens that part's first sub-tab (e.g. Part - II → its own "Text Qs").
  const handlePartChange = useCallback(
    (part: string) => {
      setActivePart(part);
      const first = subsForPart(part)[0];
      if (first) handleSubSectionChange(first);
    },
    [subsForPart, handleSubSectionChange],
  );

  // Keep the active exercise tab fully visible in the scrolling tab bar (centred where possible).
  useEffect(() => {
    const layout = subTabLayoutsRef.current[activeSubSection];
    if (!layout || !subTabScrollRef.current) return;
    const x = Math.max(0, layout.x - (screenWidth - layout.width) / 2);
    subTabScrollRef.current.scrollTo({ x, animated: true });
  }, [activeSubSection, screenWidth]);

  // Remove redundant effects and focus listeners that cause lag
  useEffect(() => {
    if (activeSection === "mcq") {
      requestAnimationFrame(() => {
        scrollViewRef.current?.scrollTo({ y: 0, animated: false });
      });
    }
  }, [quizId]);

  useEffect(() => {
    // Reset state when chapter changes ONLY
    setMcqAnswers({});
    setShowResultDialog(false);
    setMountedSections({ overview: true, [activeSection]: true });
    setMountedSubSections({ [activeSubSection]: true });
  }, [chapterId]);

  useEffect(() => {
    if (
      activeSection === "mcq" &&
      chapterData?.mcqs &&
      chapterData.mcqs.length > 0
    ) {
      const answeredCount = Object.keys(mcqAnswers).length;
      if (answeredCount === chapterData.mcqs.length) {
        setShowResultDialog(true);
        setTimeout(() => {
          scrollViewRef.current?.scrollTo({ y: 0, animated: true });
        }, 500);
      }
    }
  }, [mcqAnswers, activeSection, chapterData]);

  const renderSectionContent = useCallback(() => {
    if (!chapterData) {
      return (
        <EmptyState
          title="Content Update in Progress"
          message={`Premium JSON structured content for this chapter is currently being migrated and will be available very soon.`}
          icon="clock"
        />
      );
    }
    if (chapterData) {
      if (chapterData.isHtmlView) {
        if (
          (activeSection === "mcq" &&
            !chapterData.htmlMcqs &&
            chapterData.mcqs &&
            chapterData.mcqs.length > 0) ||
          (activeSection === "overview" && !chapterData.htmlOverview)
        ) {
          // Let it fall through to native rn UI
        } else {
          return (
            <MathWebView
              chapterData={chapterData}
              activeSection={activeSection}
              activeSubSection={activeSubSection}
              listen={listenEnabled && activeSection !== "mcq"}
              star={activeSection !== "mcq"}
              bmRef={bmRef}
              jumpRef={jumpRef}
              onCardY={onCardY}
              fontLevel={fontLevel}
              scrollYRef={scrollYRef}
              onKeepY={onKeepY}
              onScrollTop={() =>
                scrollViewRef.current?.scrollTo({ y: 0, animated: true })
              }
            />
          );
        }
      }
    }

    return (
      <View style={{ flex: 1, padding: Spacing.lg }}>
        <View style={{ gap: Spacing.xl }}>
          {mountedSections.overview && (
            <View
              style={{
                display: activeSection === "overview" ? "flex" : "none",
                gap: Spacing.lg,
                width: "100%",
              }}
            >
              <HtmlText
                html={chapterData.introduction}
                style={[scaledBody, { color: ndText(JiguuColors.textPrimary) }]}
              />
              {chapterData.summary && (
                <View
                  style={{
                    marginTop: Spacing.lg,
                    padding: Spacing.lg,
                    backgroundColor: ndBg(JiguuColors.surfaceLight),
                    borderRadius: BorderRadius.md,
                  }}
                >
                  <HtmlText
                    html="Summary"
                    style={[
                      scaledH4,
                      { color: accentColor, marginBottom: Spacing.sm },
                    ]}
                  />
                  <HtmlText
                    html={
                      Array.isArray(chapterData.summary)
                        ? chapterData.summary.join("<br/>")
                        : chapterData.summary
                    }
                    style={[scaledSmall]}
                  />
                </View>
              )}
              {chapterData.definitions &&
                chapterData.definitions.length > 0 && (
                  <View
                    style={{
                      marginTop: Spacing.md,
                      backgroundColor: ndBg(JiguuColors.surface),
                      padding: Spacing.md,
                      borderRadius: BorderRadius.md,
                    }}
                  >
                    <ThemedText
                      style={[
                        scaledH4,
                        { color: accentColor, marginBottom: Spacing.sm },
                      ]}
                    >
                      Key Definitions
                    </ThemedText>
                    {chapterData.definitions?.map((def: any, idx: number) => (
                      <View key={idx} style={{ marginBottom: Spacing.sm }}>
                        <HtmlText
                          html={def.term + ":"}
                          style={[
                            scaledBody,
                            {
                              fontFamily: "NotoSans_400Regular",
                              color: ndText(JiguuColors.textPrimary),
                            },
                          ]}
                        />
                        <HtmlText
                          html={def.description ?? ""}
                          style={[
                            scaledSmall,
                            { color: ndText(JiguuColors.textSecondary) },
                          ]}
                        />
                      </View>
                    ))}
                  </View>
                )}
              {chapterData.keyPoints && chapterData.keyPoints.length > 0 && (
                <View style={{ marginTop: Spacing.md }}>
                  <ThemedText
                    style={[
                      scaledH4,
                      { color: accentColor, marginBottom: Spacing.sm },
                    ]}
                  >
                    Important Points
                  </ThemedText>
                  {chapterData.keyPoints?.map((kp, idx) => (
                    <View
                      key={idx}
                      style={{ flexDirection: "row", marginBottom: Spacing.xs }}
                    >
                      <View
                        style={{
                          width: 8,
                          height: 8,
                          borderRadius: 4,
                          backgroundColor: accentColor,
                          marginTop: 8,
                          marginRight: 8,
                        }}
                      />
                      <View style={{ flex: 1 }}>
                        <HtmlText
                          html={kp}
                          style={[
                            scaledBody,
                            { color: ndText(JiguuColors.textPrimary) },
                          ]}
                        />
                      </View>
                    </View>
                  ))}
                </View>
              )}
            </View>
          )}

          {mountedSections.exercises && (
            <View
              style={{
                display: activeSection === "exercises" ? "flex" : "none",
                gap: Spacing.lg,
                width: "100%",
              }}
            >
              {exerciseSubSections.map((sub) => {
                const isActiveSub = sub === activeSubSection;
                const isMountedSub = mountedSubSections[sub] || isActiveSub;
                if (!isMountedSub) return null;
                let questions: any[] | undefined;
                if (sub === "examples") questions = chapterData.examples;
                else if (sub === "theorems")
                  questions = chapterData.theorems?.map((th: any) => ({
                    id: th.id,
                    number: th.number,
                    question: `${th.name}<br/><br/><span style="color: #2E7D32; font-weight: normal;">Statement:</span><br/>${th.statement}`,
                    solution: th.proof || [],
                  }));
                else
                  questions = chapterData.exercises?.find(
                    (ex: any) => ex.id === sub,
                  )?.questions;
                return (
                  <View
                    key={sub}
                    style={{
                      display: isActiveSub ? "flex" : "none",
                      gap: Spacing.lg,
                      width: "100%",
                    }}
                  >
                    {questions?.map((q: any) => (
                      <View
                        key={q.id}
                        style={{
                          backgroundColor: ndBg(JiguuColors.surface),
                          padding: Spacing.md,
                          borderRadius: BorderRadius.md,
                        }}
                      >
                        <HtmlText
                          chapterId={chapterId}
                          html={
                            sub === "theorems"
                              ? `Theorem ${q.number}:<br/>${q.question}`
                              : q.number
                                ? `Q${q.number}. ${q.question}`
                                : q.question
                          }
                          style={[
                            scaledQuestionTitle,
                            { color: accentColor, marginBottom: Spacing.sm },
                          ]}
                        />
                        <View
                          style={{
                            marginTop: Spacing.sm,
                            paddingLeft: Spacing.sm,
                            borderLeftWidth: 2,
                            borderLeftColor: ndBorder(JiguuColors.border),
                          }}
                        >
                          {q.solution?.map((step: string, sIdx: number) => (
                            <View
                              key={sIdx}
                              style={{ marginBottom: Spacing.xs }}
                            >
                              <HtmlText
                                chapterId={chapterId}
                                html={step.replace(/\n/g, "<br/>")}
                                style={[
                                  scaledBody,
                                  {
                                    color: ndText(JiguuColors.textSecondary),
                                    marginBottom: Spacing.xs,
                                  },
                                ]}
                              />
                            </View>
                          ))}
                        </View>
                      </View>
                    ))}
                  </View>
                );
              })}
            </View>
          )}

          {mountedSections.mcq && (
            <View
              style={{
                display: activeSection === "mcq" ? "flex" : "none",
                gap: Spacing.lg,
                width: "100%",
              }}
            >
              {chapterData.mcqs?.map((mcq: any, idx: number) => {
                if (!shakeAnimRefs.current[mcq.id]) {
                  shakeAnimRefs.current[mcq.id] = new Animated.Value(0);
                }
                return (
                  <Animated.View
                    key={mcq.id}
                    style={{
                      transform: [
                        { translateX: shakeAnimRefs.current[mcq.id] },
                      ],
                      backgroundColor: ndBg(JiguuColors.surface),
                      padding: Spacing.md,
                      borderRadius: BorderRadius.md,
                    }}
                  >
                    <View style={{ marginBottom: Spacing.md }}>
                      <HtmlText
                        chapterId={chapterId}
                        html={isUrdu ? `سوال ${toUrduDigits(idx + 1)}: ${mcq.question}` : `Q${idx + 1}. ${mcq.question}`}
                        style={[
                          scaledMcqQuestionTitle,
                          { color: accentColor },
                          // Class 10 Science: justified MCQ statements
                          chapterId.startsWith("sci-") ? { textAlign: "justify" } : null,
                        ]}
                      />
                    </View>
                    {(shuffledOptions[mcq.id] || mcq.options || []).map(
                      (opt: string, oIdx: number) => {
                        const isSelected = mcqAnswers[mcq.id] === opt;
                        const isSubmitted = !!mcqAnswers[mcq.id];
                        let correctOptionText = mcq.correctAnswer;
                        if (mcq.correctAnswer.length === 1) {
                          const charCode = mcq.correctAnswer
                            .toLowerCase()
                            .charCodeAt(0);
                          if (charCode >= 97 && charCode <= 122) {
                            const correctIdx = charCode - 97;
                            if (
                              correctIdx >= 0 &&
                              correctIdx < mcq.options.length
                            ) {
                              correctOptionText = mcq.options[correctIdx];
                            }
                          }
                        }
                        const isCorrect = opt === correctOptionText;
                        const isWrong = isSelected && !isCorrect;
                        let borderColor = ndBorder(JiguuColors.border);
                        let backgroundColor = "transparent";
                        if (isSubmitted) {
                          if (isSelected && isCorrect) {
                            borderColor = "#4CAF50";
                            backgroundColor = "#4CAF5020";
                          } else if (isWrong) {
                            borderColor = "#F44336";
                            backgroundColor = "#F4433620";
                          }
                        } else if (isSelected) {
                          borderColor = accentColor;
                          backgroundColor = accentColor + "20";
                        }
                        const isTallMathChapter = false;
                        return (
                          <TouchableOpacity
                            delayPressIn={0}
                            activeOpacity={0.7}
                            key={oIdx}
                            onPress={() => {
                              if (!isSubmitted) {
                                setMcqAnswers((prev) => ({
                                  ...prev,
                                  [mcq.id]: opt,
                                }));
                                if (opt !== correctOptionText) {
                                  saveMcqMistake(mcq);
                                  Animated.sequence([
                                    Animated.timing(
                                      shakeAnimRefs.current[mcq.id],
                                      {
                                        toValue: 10,
                                        duration: 50,
                                        useNativeDriver: true,
                                      },
                                    ),
                                    Animated.timing(
                                      shakeAnimRefs.current[mcq.id],
                                      {
                                        toValue: -10,
                                        duration: 50,
                                        useNativeDriver: true,
                                      },
                                    ),
                                    Animated.timing(
                                      shakeAnimRefs.current[mcq.id],
                                      {
                                        toValue: 10,
                                        duration: 50,
                                        useNativeDriver: true,
                                      },
                                    ),
                                    Animated.timing(
                                      shakeAnimRefs.current[mcq.id],
                                      {
                                        toValue: 0,
                                        duration: 50,
                                        useNativeDriver: true,
                                      },
                                    ),
                                  ]).start();
                                }
                              }
                            }}
                            style={{
                              padding: isTallMathChapter ? 14 : Spacing.sm,
                              minHeight: isTallMathChapter ? 62 : undefined,
                              flexDirection: isUrdu ? "row-reverse" : "row",
                              alignItems: "center",
                              justifyContent: "space-between",
                              borderWidth: 1.5,
                              borderColor,
                              backgroundColor,
                              borderRadius: BorderRadius.sm,
                              marginBottom: Spacing.xs,
                            }}
                          >
                            <View style={isUrdu ? { flex: 1, paddingLeft: 8 } : { flex: 1, paddingRight: 8 }}>
                              <HtmlText
                                chapterId={chapterId}
                                html={opt}
                                style={[
                                  scaledMcqOptionText,
                                  {
                                    color: isSubmitted
                                      ? isSelected && isCorrect
                                        ? "#4CAF50"
                                        : isWrong
                                          ? "#F44336"
                                          : ndText(JiguuColors.textSecondary)
                                      : ndText(JiguuColors.textSecondary),
                                    lineHeight: isTallMathChapter
                                      ? 28
                                      : isMathSection
                                        ? 22
                                        : 20,
                                  },
                                ]}
                              />
                            </View>
                            {isSubmitted && isSelected && isCorrect && (
                              <Feather name="check-circle" size={19} color="#4CAF50" />
                            )}
                            {isSubmitted && isWrong && (
                              <Feather name="x-circle" size={19} color="#F44336" />
                            )}
                          </TouchableOpacity>
                        );
                      },
                    )}

                    {/* Dynamic Explanation Panel: Hidden by default and on correct answer; Visible ONLY on wrong answer */}
                    {(() => {
                      const userChoice = mcqAnswers[mcq.id];
                      if (!userChoice) return null;
                      let correctOptionText = mcq.correctAnswer;
                      let correctLetter = "A)";
                      if (mcq.correctAnswer.length === 1) {
                        const charCode = mcq.correctAnswer
                          .toLowerCase()
                          .charCodeAt(0);
                        if (charCode >= 97 && charCode <= 122) {
                          const correctIdx = charCode - 97;
                          if (
                            correctIdx >= 0 &&
                            correctIdx < mcq.options.length
                          ) {
                            correctOptionText = mcq.options[correctIdx];
                            correctLetter = isUrdu
                              ? `${URDU_OPTION_LETTERS[correctIdx]})`
                              : `${String.fromCharCode(65 + correctIdx)})`;
                          }
                        }
                      } else {
                        const match = correctOptionText.match(/^([A-D]\)?)/i);
                        if (match) correctLetter = match[1].toUpperCase();
                      }
                      const isUserCorrect = userChoice === correctOptionText;
                      if (isUserCorrect) return null; // Hidden when user selects correct answer

                      return (
                        <View
                          style={{
                            marginTop: Spacing.md,
                            padding: Spacing.md,
                            backgroundColor: ndBg("rgba(0, 0, 0, 0.35)"),
                            ...(isUrdu
                              ? { borderRightWidth: 4, borderRightColor: accentColor }
                              : { borderLeftWidth: 4, borderLeftColor: accentColor }),
                            borderRadius: BorderRadius.sm,
                          }}
                        >
                          <ThemedText
                            style={{
                              color: accentColor,
                              fontFamily: isUrdu ? URDU_FONT_BOLD : "NotoSans_700Bold",
                              fontSize: 15,
                              marginBottom: 6,
                              ...(isUrdu ? urduLabelStyle : {}),
                            }}
                          >
                            {isUrdu
                              ? `درست جواب: ${correctLetter}`
                              : `Correct Answer is ${correctLetter.endsWith(")") ? correctLetter : `${correctLetter})`}`}
                          </ThemedText>
                          {mcq.explanation ? (
                            <View style={{ marginTop: 2 }}>
                              <ThemedText
                                style={{
                                  color: ndText("#FFFFFF"),
                                  fontFamily: isUrdu ? URDU_FONT_BOLD : "NotoSans_700Bold",
                                  fontSize: 14,
                                  marginBottom: 3,
                                  ...(isUrdu ? urduLabelStyle : {}),
                                }}
                              >
                                {isUrdu ? "وضاحت:" : "Explanation:"}
                              </ThemedText>
                              <HtmlText
                                chapterId={chapterId}
                                html={mcq.explanation}
                                style={{
                                  color: ndText("#FFFFFF"),
                                  fontFamily: "NotoSans_400Regular",
                                  fontSize: 14,
                                  lineHeight: 22,
                                  // Class 10 Science: justified MCQ explanations
                                  ...(chapterId.startsWith("sci-") ? { textAlign: "justify" as const } : {}),
                                }}
                              />
                            </View>
                          ) : null}
                        </View>
                      );
                    })()}
                  </Animated.View>
                );
              })}
            </View>
          )}
        </View>
      </View>
    );
  }, [
    chapterId,
    chapterData,
    activeSection,
    activeSubSection,
    accentColor,
    mcqAnswers,
    shuffledOptions,
    mountedSections,
    mountedSubSections,
    exerciseSubSections,
    scaledBody,
    scaledQuestionTitle,
    scaledSmall,
  ]);

  let tab1Title = "Overview";
  let tab2Title = "Q & A";
  let tab3Title = "MCQs";

  if (isUrdu) {
    tab1Title = "حوالہ";
    tab2Title = "سوال و جواب";
    tab3Title = "معروضی سوالات";
  } else if (chapterId.startsWith("c12-math-") || chapterId.startsWith("c11-math-") || chapterId.includes("-math-") || chapterId.startsWith("math-")) {
    tab1Title = "Overview";
    tab2Title = "Q & A";
  } else if (isSeniorClass) {
    tab1Title = "Reference";
    tab2Title = "Q & A";
  } else if (chapterId.startsWith("sci-")) {
    tab1Title = "Quick Revision";
    tab2Title = "Q & A";
  } else if (chapterId.startsWith("sst-") || chapterId.match(/^c\d+-(hist|geo|civ)-/)) {
    tab1Title = "Overview";
    tab2Title = "Q & A";
  } else if (chapterId.startsWith("eng-gra-")) {
    tab1Title = "Rules & Formats";
    tab2Title = "Practice Sets";
  } else if (chapterId.startsWith("eng-")) {
    tab1Title = "Summary";
    tab2Title = "Q & A";
  } else if (chapterId.match(/^c[789]-sci-/)) {
    tab2Title = "Q & A";
  }

  const homeRoute = getHomeRoute(className, chapterId);

  // ⭐ My Important: what the web view needs to save a starred card on this page
  bmRef.current = {
    chapterId,
    chapterName: chapter?.name || (route.params as any)?.chapterName || "",
    section: activeSection,
    sub: activeSection === "overview" ? "" : activeSubSection,
    tabLabel: activeSection === "overview" ? tab1Title : tab2Title,
  };

  // Urdu: wait (first time only, a moment) for the Nastaliq font, so text never flashes in the wrong font
  if (isUrdu && !urduReady) {
    return (
      <ScreenWrapper showBackButton urdu homeRoute={homeRoute}>
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
          <ActivityIndicator size="large" color={accentColor} />
        </View>
      </ScreenWrapper>
    );
  }

  return (
    <ScreenWrapper
      showBackButton
      title={chapter ? (isUrdu ? `سبق ${toUrduDigits(chapter.number)}` : `Chapter ${chapter.number}`) : ""}
      titleColor={accentColor}
      homeRoute={homeRoute}
      urdu={isUrdu}
      fontSize
      focusLandscape
    >
      <View style={styles.staticContainer}>
        <View style={[styles.tabContainer, land && !isUrdu && styles.tabContainerLand, isUrdu && { height: 48 }]}>
          <TabButton
            title={tab1Title}
            isActive={activeSection === "overview"}
            onPress={() => handleSectionChange("overview")}
            gradient={chapterGradient}
            textStyle={hwTitleStyle}
            urdu={isUrdu}
          />
          {(hasExercises || chapterId.startsWith("c12-math-") || chapterId.startsWith("c11-math-")) && (
            <TabButton
              title={tab2Title}
              isActive={activeSection === "exercises"}
              onPress={() => handleSectionChange("exercises")}
              gradient={chapterGradient}
              textStyle={hwTitleStyle}
            urdu={isUrdu}
            />
          )}
          {((chapterData?.mcqs && chapterData.mcqs.length > 0) || !isSeniorClass || chapterId.startsWith("c12-math-") || chapterId.startsWith("c11-math-")) && (
            <TabButton
              title={tab3Title}
              isActive={activeSection === "mcq"}
              onPress={() => handleSectionChange("mcq")}
              gradient={chapterGradient}
              textStyle={hwTitleStyle}
            urdu={isUrdu}
            />
          )}
        </View>

        {activeSection === "exercises" && exerciseParts.length > 1 && (
          <View style={{ height: isUrdu ? 48 : land ? 36 : 42, marginBottom: land ? 4 : Spacing.sm }}>
            <View style={[styles.subTabRow, isUrdu && styles.rtlRow]}>
              {exerciseParts.map((part) => (
                <SubTabButton
                  key={part}
                  title={part}
                  isActive={currentPart === part}
                  onPress={() => handlePartChange(part)}
                  gradient={chapterGradient}
                  textStyle={hwTitleStyle}
                  fill
                  urdu={isUrdu}
                />
              ))}
            </View>
          </View>
        )}

        {activeSection === "exercises" && visibleSubSections.length > 1 && (() => {
          // Up to 4 tabs: one full-width row, tabs share the width equally (no scrolling).
          // 5 or more tabs: horizontal scroll without a scrollbar.
          const tabCount = visibleSubSections.length;
          // Urdu chapters follow the book's own sections, so they scroll from 4 tabs (Nastaliq labels are wide)
          const useRow = isUrdu ? tabCount <= 3 : tabCount <= 4;
          const tabs = visibleSubSections.map((sub: string) => {
                let title =
                  sub === "examples"
                    ? "Examples"
                    : sub === "theorems"
                      ? "Theorems"
                      : sub === "exercises"
                        ? "Q & A"
                        : chapterData?.exercises?.find(
                            (ex: any) => ex.id === sub.trim(),
                          )?.name ||
                        sub
                          .replace("sp3-it-", "In-Text-")
                          .replace("sp3-ex", "Exercise")
                          .replace("in-text", "In-Text-")
                          .replace("it-", "In-Text-")
                          .replace("ex-", "Exercise-")
                          .replace("exercise", "Exercise ");
                if (chapterId === "sci-phy-3") {
                  const itMatch = sub.match(/sp3-it-(\d+)/);
                  if (itMatch) title = `In-Text-${itMatch[1]}`;
                  else if (sub === "sp3-ex") title = "Exercise";
                } else if (chapterId === "sci-phy-4") {
                  const itMatch = sub.match(/sp4-it-(\d+)/);
                  if (itMatch) title = `In-Text-${itMatch[1]}`;
                  else if (sub === "sp4-ex") title = "Exercise";
                }
                return (
                  <SubTabButton
                    key={sub}
                    title={title}
                    isActive={activeSubSection === sub}
                    onPress={() => handleSubSectionChange(sub)}
                    gradient={chapterGradient}
                    textStyle={hwTitleStyle}
                    fill={useRow}
                    compact={tabCount === 4}
                    urdu={isUrdu}
                    onLayout={
                      useRow
                        ? undefined
                        : (e: any) => {
                            const { x, width } = e.nativeEvent.layout;
                            subTabLayoutsRef.current[sub] = { x, width };
                          }
                    }
                  />
                );
              });
          return (
            <View style={{ height: isUrdu ? 48 : land ? 36 : 42, marginBottom: land ? 4 : Spacing.sm }}>
              {useRow ? (
                <View style={[styles.subTabRow, isUrdu && styles.rtlRow]}>{tabs}</View>
              ) : (
                <ScrollView
                  ref={subTabScrollRef}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  nestedScrollEnabled
                  style={styles.subTabScroll}
                  contentContainerStyle={styles.subTabContainer}
                  onContentSizeChange={
                    isUrdu
                      ? () => {
                          // right-to-left: the first tab sits at the right end, so start scrolled to it
                          const l = subTabLayoutsRef.current[activeSubSection];
                          if (l) subTabScrollRef.current?.scrollTo({ x: Math.max(0, l.x - (screenWidth - l.width) / 2), animated: false });
                          else subTabScrollRef.current?.scrollToEnd({ animated: false });
                        }
                      : undefined
                  }
                >
                  {isUrdu ? [...tabs].reverse() : tabs}
                </ScrollView>
              )}
            </View>
          );
        })()}

        <ZoomableScrollView
          key={`${chapterId}-${quizId}`}
          ref={scrollViewRef}
          contentContainerStyle={{ paddingBottom: 40 }}
          onScroll={(e: any) => (scrollYRef.current = e.nativeEvent.contentOffset.y)}
        >
          {renderSectionContent()}
          <ListenSpacer />
        </ZoomableScrollView>
        {listenEnabled && <ListenPlayer accent={accentColor} />}

        <Modal
          visible={showResultDialog}
          transparent
          animationType="fade"
          onRequestClose={() => resetMCQs()}
        >
          <View
            style={{
              flex: 1,
              backgroundColor: "rgba(0,0,0,0.75)",
              justifyContent: "center",
              alignItems: "center",
              padding: Spacing.lg,
            }}
          >
            {(() => {
              const totalCount = chapterData?.mcqs?.length || 0;
              const correctCount = Object.entries(mcqAnswers).filter(
                ([id, ans]) => {
                  const mcq = chapterData?.mcqs?.find(
                    (m: any) => m.id === id,
                  );
                  if (!mcq) return false;
                  let correctOptionText = mcq.correctAnswer;
                  if (mcq.correctAnswer.length === 1) {
                    const charCode = mcq.correctAnswer
                      .toLowerCase()
                      .charCodeAt(0);
                    if (charCode >= 97 && charCode <= 122) {
                      const correctIdx = charCode - 97;
                      if (
                        correctIdx >= 0 &&
                        correctIdx < mcq.options.length
                      ) {
                        correctOptionText = mcq.options[correctIdx];
                      }
                    }
                  }
                  return correctOptionText === ans;
                },
              ).length;
              const wrongCount = totalCount - correctCount;
              const percentage =
                totalCount > 0
                  ? Math.round((correctCount / totalCount) * 100)
                  : 0;

              let tierEmoji = "🏆";
              let tierTitle = "OUTSTANDING MASTERMIND!";
              let tierMessage =
                "Incredible performance! You've mastered this chapter with top-tier excellence! 🚀✨";
              let tierColor = "#FFD700";
              let tierBadgeBg = "rgba(255, 215, 0, 0.15)";
              let tierBorder = "#FFD700";

              if (percentage >= 90) {
                tierEmoji = "🏆";
                tierTitle = "OUTSTANDING MASTERMIND!";
                tierMessage =
                  "Incredible performance! You've mastered this chapter with top-tier excellence! 🚀✨";
                tierColor = "#FFD700";
                tierBadgeBg = "rgba(255, 215, 0, 0.15)";
                tierBorder = "#FFD700";
              } else if (percentage >= 75) {
                tierEmoji = "🎯";
                tierTitle = "EXCELLENT PERFORMANCE!";
                tierMessage =
                  "Strong grasp of concepts! Just a quick brush-up on minor topics and you'll hit a perfect 100%! 👏⚡";
                tierColor = "#00E5FF";
                tierBadgeBg = "rgba(0, 229, 255, 0.15)";
                tierBorder = "#00E5FF";
              } else if (percentage >= 50) {
                tierEmoji = "📚";
                tierTitle = "GOOD EFFORT!";
                tierMessage =
                  "Good attempt! Review the step-by-step solutions and key formulas to take your score to the next level! 💡📈";
                tierColor = "#FFA726";
                tierBadgeBg = "rgba(255, 167, 38, 0.15)";
                tierBorder = "#FFA726";
              } else {
                tierEmoji = "📖";
                tierTitle = "KEEP PRACTICING!";
                tierMessage =
                  "Don't worry! Read the Reference Theory guide thoroughly, understand the key explanations, and try again! 🌟💪";
                tierColor = "#FF512F";
                tierBadgeBg = "rgba(255, 81, 47, 0.15)";
                tierBorder = "#FF512F";
              }

              // Urdu chapters: the same card in Urdu (Nastaliq, right-to-left, Urdu digits)
              if (isUrdu) {
                if (percentage >= 90) {
                  tierTitle = "شاندار کارکردگی!";
                  tierMessage = "بہت خوب! آپ نے یہ سبق پوری مہارت سے سیکھ لیا ہے۔ 🚀✨";
                } else if (percentage >= 75) {
                  tierTitle = "بہت عمدہ!";
                  tierMessage = "آپ کی سمجھ مضبوط ہے۔ چند باتیں دُہرا لیجیے تو پورے نمبر آپ کے ہوں گے۔ 👏⚡";
                } else if (percentage >= 50) {
                  tierTitle = "اچھی کوشش!";
                  tierMessage = "سبق اور جوابات ایک بار پھر غور سے پڑھیے، اگلی بار نمبر اور بڑھیں گے۔ 💡📈";
                } else {
                  tierTitle = "مشق جاری رکھیے!";
                  tierMessage = "فکر نہ کیجیے! سبق اور حوالہ توجہ سے دوبارہ پڑھیے اور پھر کوشش کیجیے۔ 🌟💪";
                }
              }
              const num = (n: number) => (isUrdu ? toUrduDigits(n) : String(n));
              const pct = isUrdu ? `${toUrduDigits(percentage)}٪` : `${percentage}%`;
              const labels = isUrdu
                ? {
                    score: `(${num(totalCount)} میں سے ${num(correctCount)} درست)`,
                    correct: "درست",
                    wrong: "غلط",
                    accuracy: "درستی",
                    retake: "دوبارہ حل کیجیے",
                    close: "بند کیجیے اور جائزہ لیجیے",
                  }
                : {
                    score: `(${correctCount}/${totalCount} Correct)`,
                    correct: "Correct",
                    wrong: "Wrong",
                    accuracy: "Accuracy",
                    retake: "Retake Quiz",
                    close: "Close & Review",
                  };
              // Nastaliq needs a tall line, plus room inside each label for the tall ک / ل of "کیجیے" / "لیجیے"
              const ur = (size: number, bold = false) =>
                isUrdu
                  ? {
                      fontFamily: bold ? URDU_FONT_BOLD : URDU_FONT,
                      ...urduTextBox(size, Math.round(size * 2.2)),
                      writingDirection: "rtl" as const,
                      letterSpacing: 0,
                    }
                  : {};
              const rowDir = isUrdu ? ("row-reverse" as const) : ("row" as const);

              return (
                <View
                  style={{
                    backgroundColor: ndBg("#0F172A"),
                    borderWidth: 2,
                    borderColor: tierBorder,
                    padding: Spacing.xl,
                    borderRadius: BorderRadius.xl,
                    width: "100%",
                    maxWidth: 380,
                    alignItems: "center",
                    shadowColor: tierColor,
                    shadowOffset: { width: 0, height: 10 },
                    shadowOpacity: 0.35,
                    shadowRadius: 20,
                    elevation: 12,
                  }}
                >
                  {/* Top Emoji Badge */}
                  <View
                    style={{
                      width: 72,
                      height: 72,
                      borderRadius: 36,
                      backgroundColor: tierBadgeBg,
                      borderWidth: 2,
                      borderColor: tierColor,
                      justifyContent: "center",
                      alignItems: "center",
                      marginBottom: Spacing.md,
                    }}
                  >
                    <ThemedText style={{ fontSize: 36 }}>{tierEmoji}</ThemedText>
                  </View>

                  {/* Tier Title */}
                  <ThemedText
                    style={{
                      color: tierColor,
                      fontFamily: "NotoSans_700Bold",
                      fontSize: 18,
                      letterSpacing: 0.5,
                      textAlign: "center",
                      marginBottom: Spacing.xs,
                      ...ur(18, true),
                    }}
                  >
                    {tierTitle}
                  </ThemedText>

                  {/* Score Pill */}
                  <View
                    style={{
                      flexDirection: rowDir,
                      alignItems: "center",
                      backgroundColor: ndBg("rgba(255, 255, 255, 0.08)"),
                      paddingHorizontal: 16,
                      paddingVertical: 6,
                      borderRadius: BorderRadius.full,
                      marginVertical: Spacing.sm,
                      // Urdu: same width as the stats table below, content centred with room to breathe
                      ...(isUrdu
                        ? { width: "100%" as const, justifyContent: "center" as const, borderRadius: BorderRadius.md, paddingVertical: 8 }
                        : {}),
                    }}
                  >
                    <ThemedText
                      style={{
                        color: ndText("#FFFFFF"),
                        fontFamily: "NotoSans_700Bold",
                        fontSize: isUrdu ? 26 : 22,
                      }}
                    >
                      {pct}
                    </ThemedText>
                    <ThemedText
                      style={{
                        color: ndText(JiguuColors.textSecondary),
                        fontFamily: "NotoSans_400Regular",
                        fontSize: 14,
                        ...(isUrdu ? { marginRight: 8 } : { marginLeft: 8 }),
                        ...ur(14),
                      }}
                    >
                      {labels.score}
                    </ThemedText>
                  </View>

                  {/* Stats 3-Column Row */}
                  <View
                    style={{
                      flexDirection: rowDir,
                      width: "100%",
                      backgroundColor: ndBg("rgba(0, 0, 0, 0.3)"),
                      borderRadius: BorderRadius.md,
                      padding: Spacing.sm,
                      marginVertical: Spacing.md,
                      justifyContent: "space-around",
                    }}
                  >
                    <View style={{ alignItems: "center" }}>
                      <ThemedText
                        style={{
                          color: "#4CAF50",
                          fontFamily: "NotoSans_700Bold",
                          fontSize: isUrdu ? 22 : 16,
                        }}
                      >
                        ✓ {num(correctCount)}
                      </ThemedText>
                      <ThemedText
                        style={{
                          color: ndText(JiguuColors.textSecondary),
                          fontSize: 12,
                          ...ur(13),
                        }}
                      >
                        {labels.correct}
                      </ThemedText>
                    </View>
                    <View
                      style={{
                        width: 1,
                        backgroundColor: ndBg("rgba(255,255,255,0.1)"),
                      }}
                    />
                    <View style={{ alignItems: "center" }}>
                      <ThemedText
                        style={{
                          color: "#F44336",
                          fontFamily: "NotoSans_700Bold",
                          fontSize: isUrdu ? 22 : 16,
                        }}
                      >
                        ✗ {num(wrongCount)}
                      </ThemedText>
                      <ThemedText
                        style={{
                          color: ndText(JiguuColors.textSecondary),
                          fontSize: 12,
                          ...ur(13),
                        }}
                      >
                        {labels.wrong}
                      </ThemedText>
                    </View>
                    <View
                      style={{
                        width: 1,
                        backgroundColor: ndBg("rgba(255,255,255,0.1)"),
                      }}
                    />
                    <View style={{ alignItems: "center" }}>
                      <ThemedText
                        style={{
                          color: tierColor,
                          fontFamily: "NotoSans_700Bold",
                          fontSize: isUrdu ? 22 : 16,
                        }}
                      >
                        {pct}
                      </ThemedText>
                      <ThemedText
                        style={{
                          color: ndText(JiguuColors.textSecondary),
                          fontSize: 12,
                          ...ur(13),
                        }}
                      >
                        {labels.accuracy}
                      </ThemedText>
                    </View>
                  </View>

                  {/* Motivational Message */}
                  <ThemedText
                    style={{
                      color: "#CBD5E1",
                      fontFamily: "NotoSans_400Regular",
                      fontSize: 13.5,
                      lineHeight: 20,
                      textAlign: "center",
                      marginBottom: Spacing.lg,
                      ...ur(14),
                    }}
                  >
                    {tierMessage}
                  </ThemedText>

                  {/* Action Buttons */}
                  <TouchableOpacity
                    delayPressIn={0}
                    activeOpacity={0.8}
                    style={{
                      width: "100%",
                      // Urdu: taller button so the tall ک of "کیجیے" is not cut by overflow hidden
                      height: isUrdu ? 60 : 46,
                      borderRadius: BorderRadius.md,
                      overflow: "hidden",
                      marginBottom: Spacing.sm,
                    }}
                    onPress={() => resetMCQs()}
                  >
                    <LinearGradient
                      colors={chapterGradient as any}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={{
                        width: "100%",
                        height: "100%",
                        flexDirection: rowDir,
                        alignItems: "center",
                        justifyContent: "center",
                        gap: 8,
                      }}
                    >
                      <Feather
                        name="rotate-ccw"
                        size={16}
                        color="#FFFFFF"
                        // Urdu: icon pinned at the right so the label can use the full width
                        style={isUrdu ? { position: "absolute", right: 18 } : undefined}
                      />
                      <ThemedText
                        // one line: Android can measure Nastaliq a little narrower than it draws and wrap the last word away
                        numberOfLines={1}
                        style={{
                          color: "#FFFFFF",
                          fontFamily: "NotoSans_700Bold",
                          fontSize: 15,
                          ...ur(15, true),
                          ...(isUrdu ? { width: "100%" as const, paddingHorizontal: 40, textAlign: "center" as const } : {}),
                        }}
                      >
                        {labels.retake}
                      </ThemedText>
                    </LinearGradient>
                  </TouchableOpacity>

                  <TouchableOpacity
                    delayPressIn={0}
                    activeOpacity={0.7}
                    style={{
                      backgroundColor: ndBg("rgba(255, 255, 255, 0.08)"),
                      paddingVertical: isUrdu ? 6 : 10,
                      borderRadius: BorderRadius.md,
                      width: "100%",
                      alignItems: "center",
                    }}
                    onPress={() => resetMCQs()}
                  >
                    <ThemedText
                      // full width + one line: the whole label "بند کیجیے اور جائزہ لیجیے" always shows
                      numberOfLines={1}
                      style={{
                        color: ndText(JiguuColors.textSecondary),
                        fontFamily: "NotoSans_700Bold",
                        fontSize: 14,
                        ...ur(14, true),
                        ...(isUrdu ? { width: "100%" as const, textAlign: "center" as const } : {}),
                      }}
                    >
                      {labels.close}
                    </ThemedText>
                  </TouchableOpacity>
                </View>
              );
            })()}
          </View>
        </Modal>
      </View>
    </ScreenWrapper>
  );
}

export default memo(SolutionScreen);

/**
 * Script for the Aa font size. Android zooms the text natively (WebView textZoom); iOS gets
 * -webkit-text-size-adjust (iosZoom > 0). Before a size change, __fsCap(y) notes the element at the
 * top of the screen (y = page offset); after it, __fsRestore(z) waits for the new layout, then sends
 * the new page height and where that element's line now sits, so the reading spot stays on top.
 */
const fontSizeJS = (iosZoom: number) => `
(function () {
  var post = function (m) { window.ReactNativeWebView.postMessage(JSON.stringify(m)); };
  var setIos = function (z) { if (z > 0) document.documentElement.style.webkitTextSizeAdjust = z + '%'; };
  setIos(${iosZoom});
  window.__fsCap = function (y) {
    var a = null;
    if (y > 0) {
      var el = document.elementFromPoint(Math.round(window.innerWidth / 2), y);
      while (el && el !== document.body && el.getBoundingClientRect().height < 4) el = el.parentElement;
      if (el && el !== document.body && el !== document.documentElement) {
        var r = el.getBoundingClientRect();
        a = { el: el, f: r.height ? (y - r.top) / r.height : 0 };
      }
    }
    window.__fsA = a;
    window.__fsH = document.body.offsetHeight;
    post({ fsCap: 1 });
  };
  window.__fsRestore = function (z) {
    if (${iosZoom > 0 ? "true" : "false"}) setIos(z);
    var t0 = Date.now();
    var done = function () {
      var h = document.body.offsetHeight || document.documentElement.scrollHeight;
      var m = { fsH: h }, a = window.__fsA;
      if (a && a.el.isConnected) {
        var r = a.el.getBoundingClientRect();
        m.fsY = Math.round(r.top + a.f * r.height);
      }
      window.__fsA = null;
      post(m);
      // late reflow (fonts, maths): send the final height once more
      setTimeout(function () { post({ fsH: document.body.offsetHeight || document.documentElement.scrollHeight }); }, 600);
    };
    (function wait() {
      if (document.body.offsetHeight === window.__fsH && Date.now() - t0 < 900) return setTimeout(wait, 40);
      setTimeout(done, 80);
    })();
  };
})();
`;

/**
 * Script added to a chapter page for the card tools: a small toolbar pinned to the top corner of
 * every card with a ☆ (star the card for My Important; every subject, Maths too) and, where Listen
 * applies, a speaker icon pinned to the top corner
 * (top-left on Urdu pages) of every card (.q-card with a .q-title), and one more on each sub-part
 * (.sub-item, or a .sub-q with the answer after it). A card button reads the card without its
 * sub-parts; a sub-part button reads that sub-part (after a short instruction such as
 * "State whether true or false:"). Title-only header cards and Physics / Chemistry numericals
 * (equations with numbers, fractions, units) get no icon.
 */
const cardToolsJS = (skipNumericals: boolean, listen: boolean, star: boolean) => `
(function () {
  if (window.__ttsInit) return;
  window.__ttsInit = true;
  // let the page draw first; the card icons appear a moment later
  setTimeout(function () {
  var SKIP_NUM = ${skipNumericals ? "true" : "false"};
  var LISTEN = ${listen ? "true" : "false"};
  var STAR = ${star ? "true" : "false"};
  var STAR_ICON = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><polygon points="12 2.5 14.9 8.6 21.5 9.3 16.6 13.8 18 20.4 12 17 6 20.4 7.4 13.8 2.5 9.3 9.1 8.6 12 2.5"></polygon></svg>';
  var post = function (m) { window.ReactNativeWebView.postMessage(JSON.stringify(m)); };
  var ICON = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>';
  var css = document.createElement('style');
  css.innerHTML =
    '.tts-host{position:relative !important;padding-inline-end:42px !important;}' +
    '.tts-btn{position:absolute;top:0;inset-inline-end:0;width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.10);color:var(--tts-ac);cursor:pointer;z-index:2;-webkit-tap-highlight-color:transparent;}' +
    '.q-card.tts-card{position:relative !important;}' +
    '.card-tools{position:absolute;top:10px;inset-inline-end:10px;display:flex;gap:6px;z-index:2;}' +
    '.card-tools .tts-btn{position:static;}' +
    '.tts-star{width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(255,255,255,0.10);color:#FFD54F;cursor:pointer;-webkit-tap-highlight-color:transparent;}' +
    '.tts-star.on{background:rgba(255,213,79,0.20);box-shadow:0 0 0 1px rgba(255,213,79,0.55);}' +
    '.tts-star.on svg{fill:#FFD54F;}' +
    '.q-card.tts-card > .q-title{padding-inline-end:var(--tools-w,40px) !important;}' +
    '.q-card.bm-flash{animation:bmflash 1.8s ease-out;}' +
    '@keyframes bmflash{0%{box-shadow:0 0 0 3px #FFD54F;}100%{box-shadow:0 0 0 0 rgba(255,213,79,0);}}' +
    '.q-card.tts-on{border-color:var(--tts-ac) !important;box-shadow:0 0 0 1.5px var(--tts-ac) !important;}' +
    '.tts-btn.tts-btn-on{background:var(--tts-ac);color:#0B0F1A;}';
  document.head.appendChild(css);

  var SKIP = /^(svg|img|style|script|button|video|audio|canvas)$/;
  var BLOCK = /^(div|p|li|ul|ol|tr|table|h[1-6]|br|section|blockquote)$/;
  // text of the given nodes; skips speaker buttons, pictures and (unless it is the root) sub-parts
  function textOf(nodes) {
    var out = '';
    function walk(n, isRoot) {
      if (n.nodeType === 3) { out += n.nodeValue; return; }
      if (n.nodeType !== 1) return;
      var tag = n.tagName.toLowerCase();
      var cl = n.classList;
      if (SKIP.test(tag) || cl.contains('tts-btn') || cl.contains('card-tools') || cl.contains('diagram-card') || cl.contains('diagram-wrapper')) return;
      if (!isRoot && n.hasAttribute('data-tts-part')) return;
      if (cl.contains('frac')) {
        var nu = n.querySelector('.num'), de = n.querySelector('.den');
        out += ' ' + (nu ? nu.textContent : '') + ' by ' + (de ? de.textContent : '') + ' ';
        return;
      }
      if (tag === 'sup') {
        var t = (n.textContent || '').trim();
        out += t === '2' ? '²' : t === '3' ? '³' : ' power ' + t + ' ';
        return;
      }
      var block = BLOCK.test(tag);
      if (block) out += '\\n';
      for (var c = n.firstChild; c; c = c.nextSibling) walk(c, false);
      if (tag === 'td' || tag === 'th') out += ', ';
      if (block) out += '\\n';
    }
    nodes.forEach(function (n) { walk(n, true); });
    return out;
  }
  function numerical(nodes, text) {
    var score = 0;
    if (nodes.some(function (n) { return n.nodeType === 1 && (n.matches('.frac, .lad, .ldv, .mat, .det') || n.querySelector('.frac, .lad, .ldv, .mat, .det')); })) score += 2;
    var eq = (text.match(/[0-9)]\\s*[=×÷]\\s*[-−]?\\s*[0-9(]|=\\s*[-−]?\\s*[0-9]/g) || []).length;
    score += eq >= 2 ? 2 : eq;
    if (/\\b(Given|Calculate|Find|Compute|Determine)\\b/.test(text) && /[0-9]/.test(text)) score += 1;
    if (/[0-9]\\s?(m\\/s|km\\/h|kg|N|J|W|V|A|mol|cm|mm|nm|Hz|Pa|K|g|mL|L|s|Ω|°C)\\b/.test(text)) score += 1;
    return score >= 3;
  }
  var letters = function (t) { return t.replace(/\\s/g, '').length; };

  // sub-parts of a card: a .sub-item box, or a .sub-q with the answer that follows it
  function subParts(card) {
    var parts = [];
    var subqs = card.querySelectorAll('.sub-q');
    for (var k = 0; k < subqs.length; k++) {
      var q = subqs[k];
      var box = q.closest('.sub-item');
      if (box && card.contains(box)) {
        if (!parts.some(function (p) { return p.anchor === q || p.nodes[0] === box; })) parts.push({ anchor: q, nodes: [box] });
        continue;
      }
      var nodes = [q];
      for (var s = q.nextElementSibling; s; s = s.nextElementSibling) {
        if (s.classList.contains('sub-q') || s.classList.contains('sub-item') || s.querySelector('.sub-q')) break;
        nodes.push(s);
      }
      parts.push({ anchor: q, nodes: nodes });
    }
    return parts;
  }

  var items = [];
  function addButton(host, ac, label, nodes, card, prefix) {
    var b = document.createElement('span');
    b.className = 'tts-btn';
    b.setAttribute('role', 'button');
    b.setAttribute('aria-label', 'Listen');
    b.innerHTML = ICON;
    b.style.setProperty('--tts-ac', ac);
    var i = items.length;
    items.push({ card: card, btn: b });
    b.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      var text = (prefix ? prefix + '\\n' : '') + textOf(nodes);
      post({ tts: 1, i: i, title: label, text: text });
    });
    host.appendChild(b);
  }

  // ☆ in the card corner: star / un-star the card for "My Important"
  var stars = {};
  function addStar(host, cid, label, snippet) {
    var s = document.createElement('span');
    s.className = 'tts-star';
    s.setAttribute('role', 'button');
    s.setAttribute('aria-label', 'Mark as important');
    s.innerHTML = STAR_ICON;
    stars[cid] = s;
    s.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      s.classList.toggle('on'); // instant feedback; the app confirms with __bmSet
      post({ bm: 1, c: cid, title: label, snippet: snippet });
    });
    host.appendChild(s);
  }

  // read every card's title colour first, then change the page: reading a style right after a
  // change makes the browser recalculate the whole page each time (slow on long chapters)
  var titles = [];
  var cardList = Array.prototype.filter.call(document.querySelectorAll('.q-card'), function (c) {
    return c.querySelector('.q-title');
  });
  var colours = cardList.map(function (c) {
    return getComputedStyle(c.querySelector('.q-title')).color || '#FFFFFF';
  });
  cardList.forEach(function (card, ci) {
    var title = card.querySelector('.q-title');
    var ac = colours[ci];
    card.style.setProperty('--tts-ac', ac);
    var titleText = (title.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 60);
    titles[ci] = titleText;
    var tools = null;
    var toolsBox = function () {
      if (!tools) {
        tools = document.createElement('div');
        tools.className = 'card-tools';
        card.appendChild(tools);
        card.classList.add('tts-card');
      }
      return tools;
    };
    var parts = subParts(card);
    parts.forEach(function (p) { p.nodes.forEach(function (n) { n.setAttribute('data-tts-part', '1'); }); });

    // whole card (title, question or passage), without its sub-parts
    var main = textOf([card]);
    var titleLen = letters(title.textContent || '');
    // a card with only a title (section header) gets no button
    var mainOk = letters(main) - titleLen >= (parts.length ? 60 : 25);
    // ☆ on every card with content (Maths and numericals too)
    if (STAR && letters(card.textContent || '') - titleLen >= 25) {
      var qt = card.querySelector('.q-text, .sub-q');
      var snippet = (qt ? qt.textContent : main.replace(title.textContent || '', ''))
        .replace(/\\s+/g, ' ')
        .trim()
        .slice(0, 160);
      addStar(toolsBox(), ci, titleText, snippet);
    }
    if (LISTEN && mainOk && !(SKIP_NUM && numerical([card], main))) {
      addButton(toolsBox(), ac, titleText, [card], card);
    }
    if (tools) card.style.setProperty('--tools-w', tools.children.length * 38 + 4 + 'px');
    // a short instruction above the sub-parts ("State whether true or false:") is read before each sub-part
    var stemNodes = Array.prototype.filter.call(card.children, function (c) {
      return c !== title && !c.hasAttribute('data-tts-part') && !c.classList.contains('card-tools');
    });
    var stem = textOf(stemNodes).replace(/\\s+/g, ' ').trim();
    var prefix = parts.length && letters(stem) > 0 && letters(stem) <= 150 ? stem : '';
    // each sub-part gets its own button at the top corner of its question line
    if (LISTEN) parts.forEach(function (p) {
      var t = textOf(p.nodes);
      if (letters(t) < 12 || (SKIP_NUM && numerical(p.nodes, t))) return;
      p.anchor.classList.add('tts-host');
      var label = (p.anchor.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 60);
      addButton(p.anchor, ac, label, p.nodes, card, prefix);
    });
  });

  window.__ttsMark = function (k) {
    items.forEach(function (it, j) {
      it.btn.classList.toggle('tts-btn-on', j === k);
    });
    var on = k >= 0 && items[k] ? items[k].card : null;
    document.querySelectorAll('.q-card.tts-on').forEach(function (c) { if (c !== on) c.classList.remove('tts-on'); });
    if (on) on.classList.add('tts-on');
  };
  // the app tells which cards are starred
  window.__bmSet = function (list) {
    Object.keys(stars).forEach(function (k) {
      stars[k].classList.toggle('on', list.indexOf(Number(k)) >= 0);
    });
  };
  // opened from "My Important": report where the card is, then flash it
  window.__cardScroll = function (cid, title) {
    var target = null;
    if (title) cardList.forEach(function (c, i) { if (!target && titles[i] === title) target = c; });
    if (!target) target = cardList[cid];
    if (!target) return;
    post({ cardY: target.getBoundingClientRect().top + window.scrollY });
    target.classList.add('bm-flash');
    setTimeout(function () { target.classList.remove('bm-flash'); }, 1900);
  };
  post({ ready: 1 });
  }, 60);
})();
`;

const MathWebView = memo(
  ({ chapterData, activeSection, activeSubSection, onScrollTop, listen, star, bmRef, jumpRef, onCardY, fontLevel = 1, scrollYRef, onKeepY }: any) => {
    const [height, setHeight] = useState(500);
    const webRef = useRef<any>(null);
    // NEW DESIGN trial: light theme (the screen is mounted again on a theme switch)
    const ndLight = isNdLight();
    // where this page sits in the chapter's scroll view (to scroll to a bookmarked card)
    const topRef = useRef(0);

    // Aa font size → the WebView's own text zoom (all text, maths and tables grow; layout reflows).
    // 100% = the phone's font setting, exactly as the page looked before this feature.
    // NEW DESIGN trial: the phone's font setting does not zoom the page; "Aa" is the only text size control
    const nd = useInNewDesign();
    const wantZoom = Math.round(
      fontLevel * 100 * (nd ? 1 : PixelRatio.getFontScale()),
    );
    const [zoom, setZoom] = useState(wantZoom);
    const wantZoomRef = useRef(wantZoom);
    wantZoomRef.current = wantZoom;
    const zoomedRef = useRef(false);
    useEffect(() => {
      if (wantZoom === zoom) return;
      // 1) the page notes which line is at the top of the screen, 2) the size changes, 3) that line is put back on top
      const y = (scrollYRef?.current ?? 0) - topRef.current;
      webRef.current?.injectJavaScript(`window.__fsCap ? window.__fsCap(${Math.round(y)}) : window.ReactNativeWebView.postMessage('{"fsCap":1}'); true;`);
      const t = setTimeout(() => setZoom(wantZoomRef.current), 400); // page did not answer: change size anyway
      return () => clearTimeout(t);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [wantZoom]);
    useEffect(() => {
      if (!zoomedRef.current) {
        zoomedRef.current = true;
        return;
      }
      webRef.current?.injectJavaScript(`window.__fsRestore && window.__fsRestore(${zoom}); true;`);
    }, [zoom]);
    const sendStars = useCallback(() => {
      const b = bmRef?.current;
      if (!b) return;
      pageBookmarks(b.chapterId, b.section, b.sub).then((list) =>
        webRef.current?.injectJavaScript(`window.__bmSet && window.__bmSet(${JSON.stringify(list)}); true;`),
      );
    }, [bmRef]);

    // Listen button: mark the card that is being read (no re-render of the page)
    const sectionKey = `${activeSection}/${activeSubSection}`;
    useEffect(() => {
      if (!listen) return;
      let last = "";
      const mark = () => {
        const key = getTtsState().cardKey;
        const i = key && key.startsWith(sectionKey + ":") ? Number(key.slice(sectionKey.length + 1)) : -1;
        const js = `window.__ttsMark && window.__ttsMark(${i}); true;`;
        if (js !== last) {
          last = js;
          webRef.current?.injectJavaScript(js);
        }
      };
      return subscribeTts(mark);
    }, [listen, sectionKey]);
    const ttsLang = isUrduChapter(chapterData?.id) ? "ur" : "en";
    const skipNumericals = isNumericalScienceChapter(chapterData?.id);

    // Urdu pages: point the page at the bundled Nastaliq font files (loaded once, then cached)
    const isUrduPage = isUrduChapter(chapterData?.id);
    // Maths method captions take the chapter's own theme colour (MATHS_STYLE_RULEBOOK.md).
    const methodColour = chapterData?.id ? getChapterGradient(chapterData.id)[0] : "#FFFFFF";
    const [urduFonts, setUrduFonts] = useState<{ regular?: string; bold?: string } | null>(null);
    useEffect(() => {
      if (!isUrduPage) return;
      let alive = true;
      getUrduFontUris().then((u) => alive && setUrduFonts(u));
      return () => {
        alive = false;
      };
    }, [isUrduPage]);
    const urduCss = isUrduPage
      ? `
          ${urduFonts?.regular ? `@font-face { font-family: 'UrduNastaliq'; src: url('${urduFonts.regular}') format('truetype'); font-weight: 400; font-style: normal; }` : ""}
          ${urduFonts?.bold ? `@font-face { font-family: 'UrduNastaliq'; src: url('${urduFonts.bold}') format('truetype'); font-weight: 700; font-style: normal; }` : ""}
          html, body { direction: rtl; }
          body { font-family: 'UrduNastaliq', 'Noto Nastaliq Urdu', 'Noto Naskh Arabic', serif !important; font-size: 15px; line-height: 2.45; text-align: right; }
          b, strong { font-weight: 700; }
          .ltr { direction: ltr; unicode-bidi: isolate; display: inline-block; }
          /* The shared card rules (and the injected script) force left alignment, white questions and a left border.
             body[lang=ur] gives these rules higher specificity, so Urdu pages stay right-aligned and use the chapter's
             theme colour (--ac / --ac-light / --ac-rgb come from each Urdu chapter's own style block). */
          body[lang="ur"] .q-card, body[lang="ur"] .q-card *, body[lang="ur"] .sol-box, body[lang="ur"] .sol-box *,
          body[lang="ur"] .sol-step, body[lang="ur"] .sol-step *, body[lang="ur"] .q-title, body[lang="ur"] .q-text { text-align: right !important; }
          body[lang="ur"] .rev { text-align: justify !important; text-align-last: right !important; line-height: 2.5 !important; }
          body[lang="ur"] .pt { line-height: 2.5 !important; }
          body[lang="ur"] .dt th, body[lang="ur"] .dt td { font-size: 14px !important; line-height: 2.35 !important; padding: 7px 9px !important; }
          /* the table wrapper scrolls (clips); a little top room keeps the tall ک / گ of header cells whole */
          body[lang="ur"] .tbl-wrap { padding-top: 6px !important; }
          body[lang="ur"] .box-t { text-align: center !important; }
          body[lang="ur"] .q-card { border-color: rgba(var(--ac-rgb, 255, 255, 255), 0.35) !important; padding: 14px 16px !important; }
          body[lang="ur"] .q-title { font-size: 16.5px !important; line-height: 2.3 !important; color: var(--ac, #FFFFFF) !important; }
          body[lang="ur"] .q-text { font-size: 15px !important; font-weight: 700 !important; line-height: 2.5 !important; color: var(--ac, #FFFFFF) !important; margin-bottom: 10px !important; }
          body[lang="ur"] .sol-box { border-left: none !important; border-right: 3.5px solid var(--ac, #FFFFFF) !important; }
          body[lang="ur"] .sol-title { font-size: 14px !important; color: var(--ac-light, #FFFFFF) !important; }
          body[lang="ur"] .sol-step { font-size: 15px !important; line-height: 2.5 !important; }
          body[lang="ur"] .sol-step div { margin-top: 6px !important; margin-bottom: 6px !important; }
        `
      : "";
    const urduBaseUrl =
      isUrduPage && urduFonts?.regular?.startsWith("file://")
        ? urduFonts.regular.slice(0, urduFonts.regular.lastIndexOf("/") + 1)
        : "";

    let htmlContent = "";
    if (activeSection === "overview")
      htmlContent = chapterData.htmlOverview || "";
    else if (activeSection === "exercises")
      htmlContent = chapterData.htmlExercises?.[activeSubSection] || "";
    else if (activeSection === "mcq") htmlContent = chapterData.htmlMcqs || "";

    const fullHtml = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0">
        <style>
          body { 
            margin: 0; 
            padding: 8px 6px; 
            color: #FFFFFF; 
            font-family: -apple-system, system-ui, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; 
            font-size: 15.5px; 
            line-height: 1.6;
            background-color: transparent;
          }
          * { box-sizing: border-box; }

          /* Stacked Fraction (Vertical a over b) */
          .frac { 
            display: inline-flex !important; 
            flex-direction: column !important; 
            vertical-align: middle !important; 
            text-align: center !important; 
            font-size: 0.95em !important; 
            margin: 2px 6px !important; 
            line-height: 1.25 !important; 
          }
          .frac .num { 
            border-bottom: 1.5px solid currentColor !important; 
            padding: 1px 4px !important; 
            text-align: center !important; 
          }
          .frac .den { 
            padding: 1px 4px !important; 
            text-align: center !important; 
          }

          /* True Matrix with High-Definition Square Brackets [ ] */
          .mat {
            display: inline-flex !important;
            position: relative !important;
            vertical-align: middle !important;
            margin: 4px 6px !important;
            padding: 4px 10px !important;
          }
          .mat::before {
            content: "" !important;
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            bottom: 0 !important;
            width: 7px !important;
            border-left: 2.5px solid currentColor !important;
            border-top: 2.5px solid currentColor !important;
            border-bottom: 2.5px solid currentColor !important;
            border-top-left-radius: 4px !important;
            border-bottom-left-radius: 4px !important;
          }
          .mat::after {
            content: "" !important;
            position: absolute !important;
            right: 0 !important;
            top: 0 !important;
            bottom: 0 !important;
            width: 7px !important;
            border-right: 2.5px solid currentColor !important;
            border-top: 2.5px solid currentColor !important;
            border-bottom: 2.5px solid currentColor !important;
            border-top-right-radius: 4px !important;
            border-bottom-right-radius: 4px !important;
          }
          .mat table, .mat-table {
            width: auto !important;
            max-width: none !important;
            display: inline-table !important;
            margin: 0 !important;
            border-collapse: collapse !important;
          }
          .mat td, .mat-table td {
            padding: 4px 8px !important;
            text-align: center !important;
            color: #FFFFFF !important;
            font-weight: 600 !important;
            font-size: 15px !important;
            white-space: nowrap !important;
            word-break: normal !important;
            border: none !important;
          }

          /* True Determinant with Straight Vertical Bars | | */
          .det {
            display: inline-flex !important;
            position: relative !important;
            vertical-align: middle !important;
            margin: 4px 6px !important;
            padding: 4px 8px !important;
            border-left: 2.5px solid currentColor !important;
            border-right: 2.5px solid currentColor !important;
          }
          .det table, .det-table {
            width: auto !important;
            max-width: none !important;
            display: inline-table !important;
            margin: 0 !important;
            border-collapse: collapse !important;
          }
          .det td, .det-table td {
            padding: 4px 8px !important;
            text-align: center !important;
            color: #FFFFFF !important;
            font-weight: 600 !important;
            font-size: 15px !important;
            white-space: nowrap !important;
            word-break: normal !important;
            border: none !important;
          }

          /* Universal Card Styling */
          .q-card {
            background: rgba(15, 23, 42, 0.8) !important;
            border: 1.5px solid rgba(255, 255, 255, 0.18) !important;
            border-radius: 12px !important;
            padding: 16px !important;
            margin-bottom: 22px !important;
            box-shadow: 0 4px 15px rgba(0,0,0,0.25) !important;
          }
          .q-title {
            font-size: 17.5px !important;
            font-weight: 800 !important;
            margin-bottom: 10px !important;
            display: flex !important;
            align-items: center !important;
            gap: 8px !important;
          }
          .q-text {
            font-size: 15.5px !important;
            color: #FFFFFF !important;
            line-height: 2.1 !important;
            margin-bottom: 14px !important;
            font-weight: 500 !important;
          }
          .sub-item {
            margin-top: 16px !important;
            padding-top: 16px !important;
            border-top: 1px dashed rgba(255, 255, 255, 0.18) !important;
          }
          .sub-q {
            font-size: 15.5px !important;
            color: #FFFFFF !important;
            font-weight: 600 !important;
            margin-bottom: 12px !important;
            line-height: 2.1 !important;
          }
          .sol-box {
            background: rgba(0, 0, 0, 0.35) !important;
            border-left: 3.5px solid #FF512F;
            border-radius: 8px !important;
            padding: 14px 16px !important;
            margin-top: 12px !important;
          }
          .sol-title {
            font-size: 14.5px !important;
            font-weight: 800 !important;
            margin-bottom: 10px !important;
            display: flex !important;
            align-items: center !important;
            gap: 6px !important;
          }
          .sol-step {
            font-size: 15px !important;
            color: #FFFFFF !important;
            line-height: 2.35 !important;
          }
          .sol-step div {
            margin-top: 6px !important;
            margin-bottom: 6px !important;
          }
          .reason {
            color: #FFFFFF !important;
            font-size: 13.5px !important;
            font-style: italic !important;
            display: inline-block !important;
            margin-left: 8px !important;
          }
          .ans-box {
            background: rgba(76, 175, 80, 0.15) !important;
            border: 1.5px solid #4CAF50 !important;
            border-radius: 8px !important;
            padding: 8px 14px !important;
            margin-top: 14px !important;
            display: inline-block !important;
            line-height: 1.8 !important;
          }
          .ans-label {
            color: #A5D6A7 !important;
            font-weight: 700 !important;
            font-size: 14px !important;
          }
          .ans-val {
            color: #FFFFFF !important;
            font-weight: 700 !important;
            font-size: 15px !important;
          }
          /* Answers in pure white, in every subject. The chapters' own styles tint answer text
             (#E2E8F0, grey notes, or a pale shade of the chapter colour, also on the bold labels and
             list numbers inside answers); "html body" outranks them. Labels only inside answers (.lb
             is also used in some questions). Questions, section headings, table headers, the "Answer:"
             heading, the green Final Answer and the strong highlight colours keep their colours. */
          html body .sol-step,
          html body .sol-step .why,
          html body .sol-box .why,
          html body .q-card .li,
          html body .q-card .pr,
          html body .sol-box .li > span:first-child,
          html body .sol-box .lb,
          html body .sol-box .lbl,
          html body .sol-box .tt,
          html body .sol-box .ar i,
          html body .q-card .th .lb,
          html body .q-card .pr .lb,
          html body .q-card .li .lb,
          html body .step b,
          html body .reason,
          html body .solution {
            color: #FFFFFF !important;
          }
          /* Maths method captions ("By splitting the middle term:", "Taking common factor:"): chapter theme
             colour, normal weight, a little smaller than the steps (MATHS_STYLE_RULEBOOK.md). */
          html body .method {
            color: ${methodColour} !important;
            font-weight: 400 !important;
            font-size: 0.88em !important;
          }
        </style>
        ${urduCss ? `<style>${urduCss}</style>` : ""}
        ${ndLight ? LIGHT_PAGE_CSS : ""}
        ${
          // NEW DESIGN trial: Class 9 Maths content has its own "* { padding: 0 }" and wrappers with no
          // padding, so only the page's 6 px was left at the sides; html body outranks that reset
          nd && String(chapterData?.id || "").startsWith("c9-math-")
            ? "<style>html body { padding-left: 16px !important; padding-right: 16px !important; }" +
              // the same reset takes the lists' own indent, so their bullets hung out to the screen edge
              " html body ul, html body ol { padding-left: 22px !important; }</style>"
            : ""
        }
        ${
          // NEW DESIGN trial: Overview bullets sat against the screen edge with the page's 6 px
          // (owner 2026-12-17): more room on the side where lines start (the right for Urdu)
          nd && activeSection === "overview"
            ? `<style>html body { padding-${isUrduPage ? "right" : "left"}: 20px !important; }</style>`
            : ""
        }
      </head>
      <body${isUrduPage ? ' dir="rtl" lang="ur"' : ""}>
        ${htmlContent}
        ${
          // the bar over clear square roots (√5, √x), before the page is first shown
          htmlContent.includes("√") ? `<script>${SQRT_BAR_JS}</script>` : ""
        }
        ${ndLight ? `<script>${LIGHT_PAGE_JS}</script>` : ""}
        ${nd ? `<script>${PAGE_HEIGHT_JS}</script>` : ""}
      </body>
    </html>
  `;

    const injectedJS = `
    const style = document.createElement('style');
    style.innerHTML = \`
      * { box-sizing: border-box !important; }
      body { 
        margin: 0 !important; 
        padding: 8px 6px !important; 
        overflow-x: hidden !important; 
        width: 100% !important; 
        -webkit-user-select: none; 
        user-select: none; 
        -webkit-touch-callout: none;
      }
      p:not(.no-justify), li:not(.no-justify) {
        text-align: justify;
      }
      .q-card, .q-card *, .sol-box, .sol-box *, .sol-step, .sol-step *, .ans-box, .ans-box *, .sub-item, .sub-item *, .q-title, .q-text, .sub-q, .reason, .math-row, .equation {
        text-align: left !important;
      }
      .diagram-caption, .diagram-wrapper, .frac, .frac * {
        text-align: center !important;
      }
      p, img, div:not(.table-container):not(.table-responsive):not(.prop-table):not(.mat):not(.det), h1, h2, h3, h4, h5, h6, b, strong, span {
        word-break: break-word !important;
        overflow-wrap: break-word !important;
        max-width: 100% !important;
      }
      img { 
        max-width: 100% !important; 
        height: auto !important; 
        display: block !important; 
        margin: 15px auto !important; 
        border-radius: 8px !important;
      }
      table:not(.prop-table):not(.data-table):not(.mat-table):not(.det-table):not(.inline-table) { 
        width: 100% !important; 
        max-width: 100% !important; 
        display: table !important; 
        margin: 15px auto !important; 
        border-collapse: collapse !important;
      }
      .mat table, .mat-table, .det table, .det-table {
        width: auto !important;
        max-width: none !important;
        display: inline-table !important;
        margin: 0 !important;
        border-collapse: collapse !important;
      }
      .mat td, .mat-table td, .det td, .det-table td {
        padding: 4px 8px !important;
        text-align: center !important;
        color: #FFFFFF !important;
        font-weight: 600 !important;
        font-size: 15px !important;
        white-space: nowrap !important;
        word-break: normal !important;
        border: none !important;
      }
      .table-container, .table-responsive {
        width: 100% !important;
        max-width: 100% !important;
        overflow-x: auto !important;
        -webkit-overflow-scrolling: touch !important;
        display: block !important;
        margin: 15px 0 !important;
      }
      .table-container table, .table-responsive table, .data-table, .prop-table {
        width: 100% !important;
        max-width: 100% !important;
        display: table !important;
        margin: 0 auto !important;
        border-collapse: collapse !important;
        table-layout: auto !important;
      }
      .table-container th, .table-container td,
      .table-responsive th, .table-responsive td,
      .data-table th, .data-table td,
      .prop-table th, .prop-table td {
        text-align: center !important;
        padding: 5px 2px !important;
        font-size: 11.5px !important;
        line-height: 1.25 !important;
        word-break: normal !important;
      }
      pre, code { 
        white-space: pre-wrap !important; 
        word-wrap: break-word !important; 
      }
    \`;
    document.head.appendChild(style);
    
    setTimeout(function() {
      var h = document.body.offsetHeight || document.documentElement.offsetHeight || document.body.scrollHeight;
      window.ReactNativeWebView.postMessage(h.toString());
    }, 500);
    const observer = new MutationObserver(function() {
      var h = document.body.offsetHeight || document.documentElement.offsetHeight || document.body.scrollHeight;
      window.ReactNativeWebView.postMessage(h.toString());
    });
    observer.observe(document.body, { attributes: true, childList: true, subtree: true });
    // turning the phone re-wraps the text: send the new height, or the page would be cut off (portrait)
    // or leave empty space below it (landscape). Only a width change counts, so a new height set by the
    // app never loops back here.
    var lastW = window.innerWidth;
    window.addEventListener("resize", function() {
      if (window.innerWidth === lastW) return;
      lastW = window.innerWidth;
      setTimeout(function() {
        var h = document.body.offsetHeight || document.documentElement.offsetHeight || document.body.scrollHeight;
        window.ReactNativeWebView.postMessage(h.toString());
      }, 150);
    });
    ${fontSizeJS(Platform.OS === "ios" ? zoom : 0)}
    ${listen || star ? cardToolsJS(skipNumericals, !!listen, !!star) : ""}
    true;
  `;

    if (!htmlContent)
      return (
        <EmptyState title="No Content" message="Coming soon..." icon="clock" />
      );

    // Urdu: wait for the font files so the page is drawn once, in Nastaliq
    if (isUrduPage && !urduFonts)
      return (
        <View style={{ height: 120, alignItems: "center", justifyContent: "center" }}>
          <ActivityIndicator size="small" color="#FFFFFF" />
        </View>
      );

    return (
      <View
        onLayout={(e) => (topRef.current = e.nativeEvent.layout.y)}
        style={{
          height: Math.max(height + 10, 100),
          width: "100%",
          paddingBottom: 10,
        }}
      >
        <WebView
          originWhitelist={["*"]}
          allowFileAccess={true}
          allowFileAccessFromFileURLs={isUrduPage}
          allowUniversalAccessFromFileURLs={isUrduPage}
          allowingReadAccessToURL="*"
          mixedContentMode="always"
          source={{ html: fullHtml, baseUrl: isUrduPage ? urduBaseUrl : "" }}
          ref={webRef}
          textZoom={zoom}
          injectedJavaScript={ndLight ? injectedJS + LIGHT_PAGE_JS : injectedJS}
          onMessage={(event) => {
            if (event.nativeEvent.data) {
              if (event.nativeEvent.data.startsWith("{")) {
                try {
                  const m = JSON.parse(event.nativeEvent.data);
                  if (m.tts && listen) playCard(`${sectionKey}:${m.i}`, m.title || "", m.text || "", ttsLang);
                  else if (m.ready) {
                    if (star) sendStars();
                    const j = jumpRef?.current;
                    const b = bmRef?.current;
                    if (j && b && j.section === b.section && (j.sub || "") === b.sub)
                      webRef.current?.injectJavaScript(
                        `window.__cardScroll && window.__cardScroll(${Number(j.cid) || 0}, ${JSON.stringify(j.title || "")}); true;`,
                      );
                  } else if (m.bm && bmRef?.current) {
                    toggleBookmark({ ...bmRef.current, cid: m.c, title: m.title || "", snippet: m.snippet || "" }).then(sendStars);
                  } else if (typeof m.cardY === "number" && onCardY) {
                    onCardY(topRef.current + m.cardY);
                  } else if (m.fsCap) {
                    setZoom(wantZoomRef.current);
                  } else if (typeof m.fsH === "number") {
                    if (m.fsH > 0) setHeight(m.fsH);
                    if (typeof m.fsY === "number" && onKeepY) {
                      const y = topRef.current + m.fsY;
                      setTimeout(() => onKeepY(y), 80);
                    }
                  }
                } catch {}
              } else if (event.nativeEvent.data === "scroll_to_top") {
                if (onScrollTop) onScrollTop();
              } else {
                const numericHeight = Number(event.nativeEvent.data);
                if (!isNaN(numericHeight)) setHeight(numericHeight);
              }
            }
          }}
          scrollEnabled={false}
          hardwareAccelerationAndroid={true}
          androidLayerType="hardware"
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
          bounces={false}
          style={{ flex: 1, backgroundColor: "transparent" }}
          cacheMode="LOAD_CACHE_ELSE_NETWORK"
        />
      </View>
    );
  },
);

const darkStyles = StyleSheet.create({
  staticContainer: { flex: 1 },
  header: {
    flexDirection: "row",
    marginBottom: Spacing.sm,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.sm,
    alignItems: "center",
    justifyContent: "center",
  },
  chapterIcon: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    marginRight: Spacing.sm,
  },
  chapterIconText: {
    color: "#fff",
    fontSize: 14,
    fontFamily: "NotoSans_400Regular",
  },
  title: {
    ...Typography.h4,
    fontSize: 16,
    lineHeight: 22,
    color: ndText(JiguuColors.textPrimary),
    textAlign: "center",
  },
  tabContainerLand: {
    height: 38,
    marginBottom: 4,
  },
  tabContainer: {
    flexDirection: "row",
    height: 44,
    marginBottom: Spacing.sm,
    marginHorizontal: Spacing.md,
    backgroundColor: JiguuColors.surface,
    borderRadius: BorderRadius.full,
    padding: 4,
    gap: 4,
  },
  tabButton: {
    flex: 1,
    height: "100%",
    paddingHorizontal: 4,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: "transparent",
    overflow: "hidden",
  },
  tabButtonGradient: {
    width: "100%",
    height: "100%",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: BorderRadius.full,
    paddingHorizontal: 4,
  },
  tabText: {
    ...Typography.small,
    fontSize: 13,
    fontFamily: "NotoSans_500Medium",
    color: JiguuColors.textSecondary,
    textAlign: "center",
  },
  tabTextActive: { color: "#fff" },
  subTabScroll: { flex: 1 },
  // Urdu chapters: tabs read right to left (first tab on the right)
  rtlRow: { flexDirection: "row-reverse" },
  // up to 4 exercise tabs: one full-width row, each tab gets an equal share (50/50, 33/33/33, 25 × 4)
  subTabRow: {
    flex: 1,
    width: "100%",
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingHorizontal: Spacing.md,
  },
  subTabButtonFill: {
    flex: 1,
    minWidth: 0,
    paddingHorizontal: 8,
    justifyContent: "center",
  },
  // 4 tabs share the row: keep inner padding minimal so labels like "Short Answer" fit without shrinking
  subTabButtonCompact: { paddingHorizontal: 2 },
  tabButtonGradientCompact: { paddingHorizontal: 0 },
  tabTextCompact: { fontSize: 12 },
  // 5+ exercise tabs: scrolling row. Left-aligned on purpose — centring overflowing content
  // (justifyContent: "center" + flexGrow) pushes the first tab past the left edge where it cannot be scrolled to.
  subTabContainer: {
    paddingHorizontal: Spacing.md,
    gap: 8,
    alignItems: "center",
  },
  // Urdu sub-tabs: fixed height with room for tall Nastaliq letters (گ، ک), label never shrinks
  // The ک of کیجیے rises ~2.2× the font size above the baseline: 42px + 4px top padding keeps its tip inside
  // the pill (overflow hidden) at normal and enlarged system font sizes.
  urduSubTab: { minHeight: 44, paddingVertical: 0, paddingHorizontal: 16, justifyContent: "center" },
  urduSubTabText: { ...urduTextBox(13, 30, 2.2, 0.6), textAlignVertical: "center" },
  subTabButton: {
    paddingVertical: 6,
    paddingHorizontal: 16,
    minWidth: 90,
    alignItems: "center",
    borderRadius: BorderRadius.full,
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.2)",
    backgroundColor: JiguuColors.surface,
    overflow: "hidden",
  },
  subTabButtonActive: { borderColor: "transparent" },
  tabButtonWrapper: {
    width: "100%",
    height: "100%",
    borderRadius: BorderRadius.full,
    overflow: "hidden",
  },
  glossOverlay: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    height: "50%",
    backgroundColor: "rgba(255, 255, 255, 0.3)",
  },
});
// NEW DESIGN trial: a light copy in the new design's light theme
const styles = ndStyles(darkStyles);
