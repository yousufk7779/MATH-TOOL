/**
 * NEW DESIGN frame, the same on every screen:
 *   header (☰, ‹ back on inner screens, JiGUU logo with "Learn Smart . Study Smarter", student photo),
 *   ending with ONE thin light line
 *   grey label line on the plain screen background: where you are ("Class 12 English · Chapter 1"),
 *   left-aligned; "Aa" at its right end on chapter pages
 *   content
 *   footer: My Progress · Exam Mode · (HOME) · My Mistakes · Search
 * Dark theme: header and footer are the screen's own navy. Light theme: they are white. Never grey.
 * Old screens get the frame through ScreenWrapper (frameContext.ts); new screens use it with `themed`
 * and pass their own `label`.
 */
import React, { useEffect, useState } from "react";
import {
  LayoutChangeEvent,
  Pressable,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation, useRoute } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";
import Feather from "@expo/vector-icons/Feather";

import { FontSizeButton } from "@/components/FontSizeButton";
import { useIsLandscape } from "@/hooks/useIsLandscape";
import {
  ACCENT,
  CLASS_TILES,
  DARK,
  FONT,
  FOOTER_COLOURS,
  FOOTER_COLOURS_LIGHT,
  PINK,
  Palette,
  READING_BG,
  accentText,
  withAlpha,
} from "@/new-design/theme";
import {
  useStore,
  lastChapterStore,
  lastClassStore,
  profileStore,
} from "@/new-design/prefs";
import {
  CLASS_ROUTE,
  FooterTab,
  classOf,
  footerTabOf,
  routeLabel,
} from "@/new-design/nav";
import { useSideMenu } from "@/new-design/SideMenu";
import { NdLogo } from "@/new-design/Logo";
import { Avatar, Popup, Pressy, T, usePalette } from "@/new-design/ui";
import type { FrameProps } from "@/new-design/frameContext";
import { NdLightContext } from "@/new-design/lightStyles";

/** reused old screens that follow the light theme (chapter pages stay dark) */
const FOLLOWS_THEME = [
  "Mistakes",
  "Progress",
  "Bookmarks",
  "Search",
  "AboutEducator",
  "Quiz",
  "Exam",
  // chapter pages too (owner, 2026-12-16 night); their HTML gets new-design/lightPage.ts
  "Solution",
];

/** the menu screens that show "Welcome, <name>" (owner, 2026-12-17): Home, a class's subjects
 *  and a subject's chapters; never a chapter page or a tool screen */
const WELCOME_ROUTES = new Set([
  "ClassSelector",
  // a class's subjects ("Home" is the Class 10 screen)
  "Home", "Class7", "Class8", "Class9", "Class11", "Class12",
  // a subject's chapters: tiles, or panels (English, Social Science, Urdu, Science)
  "ChapterList",
  "Class7English", "Class8English", "Class9English", "Class10English", "Class11English", "Class12English",
  "Class7SocialScience", "Class8SocialScience", "Class9SocialScience", "Class10SocialScience",
  "Class8Urdu", "Class9Urdu", "Class10Urdu",
  "ScienceTopics",
]);

export function Frame({
  children,
  label,
  confirmLeave,
  fontSize,
  focusLandscape,
  themed = false,
}: FrameProps & {
  /** the grey "where you are" line; reused old screens get it from their route */
  label?: string;
  /** new screens: the content follows the theme (light / dark); old screens stay dark */
  themed?: boolean;
}) {
  const p = usePalette();
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const land = useIsLandscape();

  const leave = (go: () => void) => (confirmLeave ? confirmLeave(go) : go());
  const isHome = route.name === "ClassSelector";
  const canBack = !isHome && navigation.canGoBack();
  const back = () => leave(() => navigation.goBack());
  const home = () =>
    leave(() =>
      navigation.reset({ index: 0, routes: [{ name: "ClassSelector" }] }),
    );
  const cls = classOf(route);
  // Continue Reading: remember the chapter page opened last in this class (on this phone only)
  const chapterId: string | undefined =
    route.name === "Solution" ? route.params?.chapterId : undefined;
  const chapterName: string = route.params?.chapterName || "";
  useEffect(() => {
    if (!chapterId || !cls) return;
    lastChapterStore.load().then((all) => {
      if (all[cls]?.id === chapterId) return;
      lastChapterStore.set({
        ...all,
        [cls]: { id: chapterId, name: chapterName },
      });
    });
  }, [chapterId, chapterName, cls]);
  const hideFooter = land && !!focusLandscape;
  const follows = themed || FOLLOWS_THEME.includes(route.name);
  const contentBg = follows ? p.bg : READING_BG;
  // the label sits on the content's background: old screens are navy in both themes
  const labelColour = follows ? p.label : DARK.label;
  const light = follows && p.mode === "light";
  const text = label ?? routeLabel(route);
  // Home, subjects and chapters screens: "Welcome, <name>" at the right of the label line ("Welcome"
  // with no name saved). The full name as typed (first name and surname), each word with a capital letter: "sameer khan" → "Sameer Khan"
  const fullName = useStore(profileStore)
    .name.trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");

  return (
    <View style={[styles.root, { backgroundColor: contentBg }]}>
      <Header p={p} land={land} canBack={canBack} onBack={back} onHome={home} />
      <View
        style={[
          styles.labelLine,
          {
            height: land ? 26 : 32,
            paddingLeft: insets.left + 16,
            paddingRight: insets.right + 10,
          },
        ]}
      >
        <T
          // up to two lines (the line is 32 px, a text line 16 px): a long label such as
          // "Class 12 Political Science · Select your chapter" beside the Welcome wraps, never cut
          numberOfLines={2}
          adjustsFontSizeToFit
          minimumFontScale={0.75}
          maxFontSizeMultiplier={1.1}
          color={labelColour}
          style={styles.label}
        >
          {text}
        </T>
        {WELCOME_ROUTES.has(route.name) ? (
          <T
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.75}
            maxFontSizeMultiplier={1.1}
            color={labelColour}
            style={styles.welcome}
          >
            {/* Home: "Welcome, <full name>"; the subjects and chapters screens: the short "Hi, <first name>",
                so the "Select your …" guide beside it has room (owner, 2026-12-17) */}
            {isHome
              ? fullName
                ? "Welcome, "
                : "Welcome"
              : fullName
                ? "Hi, "
                : "Hi"}
            {fullName ? <T color={PINK}>{isHome ? fullName : fullName.split(" ")[0]}</T> : null}
          </T>
        ) : null}
        {fontSize ? (
          <FontSizeButton
            small
            style={[
              styles.aa,
              {
                backgroundColor: withAlpha("#00C6FF", 0.12),
                borderColor: withAlpha("#00C6FF", 0.45),
              },
            ]}
          />
        ) : null}
      </View>
      <View
        style={[
          styles.content,
          { paddingLeft: insets.left, paddingRight: insets.right },
        ]}
      >
        <NdLightContext.Provider value={light}>
          {children}
        </NdLightContext.Provider>
      </View>
      {hideFooter ? (
        <View style={{ height: insets.bottom, backgroundColor: contentBg }} />
      ) : (
        <Footer
          p={p}
          land={land}
          routeName={route.name}
          cls={cls}
          leave={leave}
          onHome={home}
        />
      )}
    </View>
  );
}

/* ───────────── header ───────────── */

function IconBtn({
  name,
  onPress,
  p,
  label,
  size = 22,
}: {
  name: keyof typeof Feather.glyphMap;
  onPress: () => void;
  p: Palette;
  label: string;
  size?: number;
}) {
  return (
    <Pressy
      onPress={onPress}
      hitSlop={6}
      scaleTo={0.9}
      style={styles.iconBtn}
      accessibilityLabel={label}
    >
      <Feather name={name} size={size} color={p.text} />
    </Pressy>
  );
}

function Header({
  p,
  land,
  canBack,
  onBack,
  onHome,
}: {
  p: Palette;
  land: boolean;
  canBack: boolean;
  onBack: () => void;
  onHome: () => void;
}) {
  const insets = useSafeAreaInsets();
  const menu = useSideMenu();
  // narrow phone (large display size): the logo sits between the buttons and shrinks to that room
  const { width: W } = useWindowDimensions();
  const narrow = W - insets.left - insets.right < 340;
  const leftW = canBack ? 80 : 40;
  const room = narrow
    ? W - insets.left - insets.right - 20 - leftW - (land ? 32 : 36) - 8
    : undefined;
  return (
    <View
      style={[
        styles.header,
        {
          paddingTop: insets.top,
          paddingLeft: insets.left + 8,
          paddingRight: insets.right + 12,
          backgroundColor: p.bar,
          borderBottomColor: p.barLine,
        },
      ]}
    >
      <View style={[styles.bar, { height: land ? 52 : 68 }]}>
        <View style={[styles.side, narrow && styles.sideNarrow]}>
          <IconBtn name="menu" onPress={menu.open} p={p} label="Menu" />
          {canBack ? (
            <IconBtn
              name="chevron-left"
              size={26}
              onPress={onBack}
              p={p}
              label="Back"
            />
          ) : null}
        </View>
        <Pressable
          onPress={onHome}
          hitSlop={4}
          accessibilityLabel="JiGUU home"
          style={styles.logoWrap}
        >
          <NdLogo p={p} land={land} room={room} />
        </Pressable>
        <View
          style={[styles.side, styles.sideRight, narrow && styles.sideNarrow]}
        >
          {/* only shows the photo; it is changed from the side menu */}
          <View accessibilityLabel="Profile photo">
            <Avatar size={land ? 32 : 36} />
          </View>
        </View>
      </View>
    </View>
  );
}

/* ───────────── footer with the raised Home button ───────────── */

type Tab = Exclude<FooterTab, "home">;
const TABS: { key: Tab; label: string }[] = [
  { key: "progress", label: "My Progress" },
  { key: "exam", label: "Exam Mode" },
  { key: "mistakes", label: "My Mistakes" },
  { key: "search", label: "Search" },
];
const ROUTE_OF: Record<Tab, string> = {
  progress: "Progress",
  exam: "Exam",
  mistakes: "Mistakes",
  search: "Search",
};

/** footer icons; My Mistakes = a notebook with a small ✕ */
function TabIcon({
  k,
  size,
  colour,
}: {
  k: Tab;
  size: number;
  colour: string;
}) {
  if (k === "mistakes")
    return (
      <View>
        <Feather name="book" size={size} color={colour} />
        <View style={[styles.xBadge, { backgroundColor: colour }]}>
          <Feather name="x" size={9} color="#FFFFFF" />
        </View>
      </View>
    );
  const name = { progress: "bar-chart-2", exam: "clock", search: "search" }[k];
  return <Feather name={name as any} size={size} color={colour} />;
}

function Footer({
  p,
  land,
  routeName,
  cls,
  leave,
  onHome,
}: {
  p: Palette;
  land: boolean;
  routeName: string;
  cls?: string;
  leave: (go: () => void) => void;
  onHome: () => void;
}) {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  // narrow phone (large display size): slightly smaller labels, so all five fit
  const { width: W } = useWindowDimensions();
  // each of the 5 slots is (W - 8) / 5 wide; "My Mistakes" needs about 6.4 × the font size
  const labelSize = Math.min(10.5, Math.floor(((W - 8) / 5 / 6.4) * 2) / 2);
  const lastClass = useStore(lastClassStore);
  const [pickFor, setPickFor] = useState<Tab | null>(null);
  const active = footerTabOf(routeName);
  // Home screen: no class chosen yet, so the four buttons only show a small tooltip
  const onHomeScreen = routeName === "ClassSelector";
  const [centres, setCentres] = useState<Record<string, number>>({});
  const [footW, setFootW] = useState(0);
  const [tip, setTip] = useState<{ key: Tab; n: number } | null>(null);
  useEffect(() => {
    if (!tip) return;
    const t = setTimeout(() => setTip(null), 2000);
    return () => clearTimeout(t);
  }, [tip]);
  const showTip = (key: Tab) =>
    setTip((cur) => ({ key, n: (cur?.n ?? 0) + 1 }));
  const measure = (key: string) => (e: LayoutChangeEvent) => {
    const { x, width } = e.nativeEvent.layout;
    const c = x + width / 2;
    setCentres((m) => (m[key] === c ? m : { ...m, [key]: c }));
  };

  const open = (key: Tab, c: string) => {
    lastClassStore.set(c);
    leave(() => navigation.navigate(ROUTE_OF[key], { className: c }));
  };
  const press = (key: Tab) => {
    // the class of the screen in front, else the class opened last
    const c = cls || lastClass || "";
    if (key === "search")
      leave(() =>
        navigation.navigate("Search", c ? { className: c } : undefined),
      );
    else if (c && CLASS_ROUTE[c]) open(key, c);
    else setPickFor(key);
  };

  const tab = (t: (typeof TABS)[number]) => {
    const on = active === t.key;
    const colour = (p.mode === "light" ? FOOTER_COLOURS_LIGHT : FOOTER_COLOURS)[
      t.key
    ];
    const body = (
      <>
        <View
          style={[
            styles.pill,
            land && styles.pillLand,
            on && { backgroundColor: withAlpha(colour, 0.16) },
          ]}
        >
          <TabIcon k={t.key} size={land ? 18 : 21} colour={colour} />
        </View>
        <T
          size={labelSize}
          weight={on ? "bold" : "semi"}
          color={on ? colour : p.text2}
          numberOfLines={1}
          adjustsFontSizeToFit
          minimumFontScale={0.75}
          maxFontSizeMultiplier={1}
        >
          {t.label}
        </T>
      </>
    );
    // on Home: same full-colour look, but no press effect; a tap shows the tooltip
    return onHomeScreen ? (
      <Pressable
        key={t.key}
        onPress={() => showTip(t.key)}
        onLayout={measure(t.key)}
        style={styles.tab}
        accessibilityRole="tab"
        accessibilityLabel={t.label}
        accessibilityHint="Please select your class"
      >
        {body}
      </Pressable>
    ) : (
      <Pressy
        key={t.key}
        onPress={() => press(t.key)}
        scaleTo={0.9}
        style={styles.tab}
        accessibilityRole="tab"
        accessibilityState={{ selected: on }}
        accessibilityLabel={t.label}
      >
        {body}
      </Pressy>
    );
  };
  const ring = land ? 54 : 64;
  const homeBody = (
    <>
      <View
        style={[
          styles.homeRing,
          {
            width: ring,
            height: ring,
            borderRadius: ring / 2,
            marginTop: land ? -20 : -28,
            backgroundColor: p.bar,
          },
        ]}
      >
        <LinearGradient
          colors={ACCENT}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.home}
        >
          <Feather name="home" size={land ? 21 : 24} color="#FFFFFF" />
        </LinearGradient>
      </View>
      <T
        size={labelSize}
        weight="bold"
        color={accentText(p)}
        style={{ marginTop: -2 }}
        maxFontSizeMultiplier={1}
      >
        Home
      </T>
    </>
  );

  return (
    <View
      onLayout={(e) => setFootW(e.nativeEvent.layout.width)}
      style={[
        styles.footer,
        {
          backgroundColor: p.bar,
          borderTopColor: p.barLine,
          paddingBottom: Math.max(insets.bottom, land ? 4 : 8),
          paddingTop: land ? 4 : 7,
          paddingLeft: insets.left + 4,
          paddingRight: insets.right + 4,
        },
      ]}
    >
      {tab(TABS[0])}
      {tab(TABS[1])}
      {onHomeScreen ? (
        // already on Home: nothing happens
        <View
          style={styles.tab}
          accessibilityRole="tab"
          accessibilityLabel="Home"
        >
          {homeBody}
        </View>
      ) : (
        <Pressy
          onPress={onHome}
          scaleTo={0.92}
          style={styles.tab}
          accessibilityRole="tab"
          accessibilityLabel="Home"
        >
          {homeBody}
        </Pressy>
      )}
      {tab(TABS[2])}
      {tab(TABS[3])}
      {tip && centres[tip.key] !== undefined ? (
        <Tooltip key={tip.n} centre={centres[tip.key]} width={footW} />
      ) : null}

      <Popup
        visible={!!pickFor}
        onClose={() => setPickFor(null)}
        title="Choose your class"
        subtitle="My Progress, Exam Mode and My Mistakes open for this class"
      >
        <View style={styles.pickGrid}>
          {CLASS_TILES.map((c) => (
            <Pressy
              key={c.cls}
              onPress={() => {
                const k = pickFor!;
                setPickFor(null);
                open(k, c.cls);
              }}
              style={styles.pickItem}
            >
              <LinearGradient
                colors={c.colors as any}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.pickInner}
              >
                <T weight="bold" size={15} color="#FFFFFF">
                  {c.label}
                </T>
              </LinearGradient>
            </Pressy>
          ))}
        </View>
      </Popup>
    </View>
  );
}

/** "Please select your class": a small bubble just above the footer, pointing at the tapped button */
// a small one-line bubble just above the tapped footer button, with a pointer to it
const TIP_H = 30;
function Tooltip({ centre, width }: { centre: number; width: number }) {
  const [w, setW] = useState(0);
  const left = Math.max(8, Math.min(centre - w / 2, width - w - 8));
  return (
    <Animated.View
      entering={FadeIn.duration(180)}
      exiting={FadeOut.duration(260)}
      pointerEvents="none"
      style={styles.tip}
    >
      <View style={[styles.tipPointer, { left: centre - 6 }]} />
      <View
        onLayout={(e) => setW(e.nativeEvent.layout.width)}
        style={[styles.tipBubble, { left: w ? left : 0, opacity: w ? 1 : 0 }]}
      >
        <T
          weight="semi"
          size={12.5}
          color="#FFFFFF"
          numberOfLines={1}
          maxFontSizeMultiplier={1.1}
          style={styles.tipText}
        >
          Please select your class
        </T>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  tip: {
    position: "absolute",
    left: 0,
    right: 0,
    top: -(TIP_H + 12),
    height: TIP_H + 8,
  },
  tipBubble: {
    position: "absolute",
    top: 0,
    height: TIP_H,
    borderRadius: TIP_H / 2,
    paddingHorizontal: 14,
    justifyContent: "center",
    backgroundColor: ACCENT[1],
    shadowColor: "#000",
    shadowOpacity: 0.18,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 6,
  },
  tipText: { lineHeight: 16, includeFontPadding: false },
  tipPointer: {
    position: "absolute",
    top: TIP_H - 8,
    width: 12,
    height: 12,
    backgroundColor: ACCENT[1],
    transform: [{ rotate: "45deg" }],
    elevation: 6,
  },
  root: { flex: 1 },
  content: { flex: 1 },
  header: { borderBottomWidth: 1, zIndex: 10 },
  bar: { flexDirection: "row", alignItems: "center" },
  side: { flexDirection: "row", alignItems: "center", minWidth: 84, zIndex: 2 },
  sideRight: { justifyContent: "flex-end" },
  sideNarrow: { minWidth: 0 },
  iconBtn: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  logoWrap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
  },
  labelLine: { flexDirection: "row", alignItems: "center", gap: 10 },
  // the same size and weight as the logo's subtitle (small JiguuLogo: 12.5, regular)
  label: {
    flex: 1,
    fontFamily: FONT.regular,
    fontSize: 12.5,
    lineHeight: 16,
    letterSpacing: 0.3,
    includeFontPadding: false,
  },
  // its own style, never mixed with the label's flex: 1 (on Android, flex: 1 with flexBasis "auto"
  // and flexGrow 0 lays the text out at no size at all)
  welcome: {
    flexShrink: 1,
    maxWidth: "60%",
    fontFamily: FONT.regular,
    fontSize: 12.5,
    lineHeight: 16,
    letterSpacing: 0.3,
    includeFontPadding: false,
    textAlign: "right",
  },
  aa: {
    width: 32,
    height: 26,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1,
  },
  footer: {
    flexDirection: "row",
    alignItems: "flex-end",
    borderTopWidth: 1,
  },
  tab: { flex: 1, alignItems: "center", gap: 3 },
  pill: {
    width: 48,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  pillLand: { height: 24 },
  xBadge: {
    position: "absolute",
    right: -5,
    bottom: -3,
    width: 13,
    height: 13,
    borderRadius: 7,
    alignItems: "center",
    justifyContent: "center",
  },
  homeRing: {
    padding: 5,
    shadowColor: ACCENT[1],
    shadowOpacity: 0.4,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 8,
  },
  home: {
    flex: 1,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center",
  },
  pickGrid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  pickItem: { width: "48%", flexGrow: 1 },
  pickInner: { borderRadius: 12, paddingVertical: 14, alignItems: "center" },
});
