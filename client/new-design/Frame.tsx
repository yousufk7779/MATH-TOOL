/**
 * NEW DESIGN frame, the same on every screen:
 *   header (☰, ‹ back on inner screens, JiGUU logo, student photo)
 *   thin line under it (🔍 search pop-up · small title · Aa on chapter pages)
 *   content
 *   footer: My Progress · Exam Mode · (HOME) · My Mistakes · My Class
 * Old screens get it through ScreenWrapper (frameContext.ts); new screens use it directly with `themed`.
 */
import React, { useState } from "react";
import { Image, Pressable, StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useNavigation, useRoute } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import Feather from "@expo/vector-icons/Feather";

import { FontSizeButton } from "@/components/FontSizeButton";
import { useIsLandscape } from "@/hooks/useIsLandscape";
import { URDU_FONT_BOLD, urduTextBox } from "@/utils/urduFont";
import { followClass } from "@/utils/daily-challenge";
import {
  ACCENT,
  CLASS_TILES,
  FOOTER_COLOURS,
  FOOTER_COLOURS_LIGHT,
  Palette,
  READING_BG,
  accentText,
  withAlpha,
} from "@/new-design/theme";
import { useStore, lastClassStore } from "@/new-design/prefs";
import { CLASS_ROUTE, FooterTab, classOf, footerTabOf } from "@/new-design/nav";
import { useSideMenu } from "@/new-design/SideMenu";
import { Avatar, Popup, Pressy, T, usePalette } from "@/new-design/ui";
import type { FrameProps } from "@/new-design/frameContext";

const logoLight = require("./assets/jiguu-logo-light.png");
const logoDark = require("./assets/jiguu-logo-dark.png");
const LOGO_RATIO = 2.018;

export function Frame({
  children,
  title,
  titleColor,
  confirmLeave,
  urdu,
  fontSize,
  focusLandscape,
  themed = false,
}: FrameProps & {
  /** new screens: the content follows the theme (light / dark); old screens stay dark */
  themed?: boolean;
}) {
  const p = usePalette();
  const route = useRoute<any>();
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const land = useIsLandscape();

  if (route.name === "Search") {
    return <SearchPopup p={p}>{children}</SearchPopup>;
  }

  const leave = (go: () => void) => (confirmLeave ? confirmLeave(go) : go());
  const isHome = route.name === "ClassSelector";
  const canBack = !isHome && navigation.canGoBack();
  const back = () => leave(() => navigation.goBack());
  const home = () =>
    leave(() =>
      navigation.reset({ index: 0, routes: [{ name: "ClassSelector" }] }),
    );
  const cls = classOf(route);
  const openSearch = () =>
    navigation.navigate(
      "Search",
      cls && !isHome ? { className: cls } : undefined,
    );
  const hideFooter = land && !!focusLandscape;

  return (
    <View
      style={[styles.root, { backgroundColor: themed ? p.bg : READING_BG }]}
    >
      <Header
        p={p}
        land={land}
        canBack={canBack}
        onBack={back}
        onHome={home}
        onSearch={openSearch}
        title={title}
        titleColor={titleColor}
        urdu={urdu}
        fontSize={fontSize}
      />
      <View
        style={[
          styles.content,
          { paddingLeft: insets.left, paddingRight: insets.right },
        ]}
      >
        {children}
      </View>
      {hideFooter ? (
        <View
          style={{
            height: insets.bottom,
            backgroundColor: themed ? p.bg : READING_BG,
          }}
        />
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

/* ───────────── header + the thin line under it ───────────── */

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
  onSearch,
  title,
  titleColor,
  urdu,
  fontSize,
}: {
  p: Palette;
  land: boolean;
  canBack: boolean;
  onBack: () => void;
  onHome: () => void;
  onSearch: () => void;
  title?: string;
  titleColor?: string;
  urdu?: boolean;
  fontSize?: boolean;
}) {
  const insets = useSafeAreaInsets();
  const menu = useSideMenu();
  const navigation = useNavigation<any>();
  const logoH = land ? 26 : 34;
  const titleText = title ? (
    <T
      numberOfLines={1}
      maxFontSizeMultiplier={1.1}
      color={titleColor || p.text}
      style={
        urdu ? [styles.urduTitle, urduTextBox(15, 30, 2.1, 0.6)] : styles.title
      }
    >
      {title}
    </T>
  ) : null;
  const aa = fontSize ? (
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
  ) : null;
  const search = (
    <Pressy
      onPress={onSearch}
      hitSlop={8}
      scaleTo={0.9}
      style={styles.search}
      accessibilityLabel="Search"
    >
      <Feather name="search" size={land ? 17 : 18} color={accentText(p)} />
    </Pressy>
  );

  return (
    <View
      style={[
        styles.header,
        {
          paddingTop: insets.top,
          paddingLeft: insets.left + 8,
          paddingRight: insets.right + 10,
          backgroundColor: p.surface,
          borderBottomColor: p.line,
          shadowColor: p.shadow,
        },
      ]}
    >
      <View style={[styles.bar, { height: land ? 44 : 54 }]}>
        <View style={styles.side}>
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
          {land ? search : null}
        </View>
        <Pressable
          onPress={onHome}
          hitSlop={4}
          accessibilityLabel="JiGUU home"
          style={styles.logoWrap}
        >
          {land && title ? (
            titleText
          ) : (
            <Image
              source={p.mode === "dark" ? logoLight : logoDark}
              style={{ height: logoH, width: logoH * LOGO_RATIO }}
              resizeMode="contain"
            />
          )}
        </Pressable>
        <View style={[styles.side, styles.sideRight]}>
          {land ? aa : null}
          <Pressy
            onPress={() => navigation.navigate("Profile")}
            scaleTo={0.92}
            accessibilityLabel="My profile"
          >
            <Avatar size={land ? 32 : 36} />
          </Pressy>
        </View>
      </View>
      {land ? null : (
        <View style={[styles.subline, { borderTopColor: p.line }]}>
          {search}
          <View style={styles.subTitle} pointerEvents="none">
            {titleText}
          </View>
          <View style={styles.subRight}>{aa}</View>
        </View>
      )}
    </View>
  );
}

/* ───────────── footer with the raised Home button ───────────── */

const TABS: {
  key: Exclude<FooterTab, "home">;
  label: string;
  icon: keyof typeof Feather.glyphMap;
}[] = [
  {
    key: "progress",
    label: "My Progress",
    icon: "bar-chart-2",
  },
  {
    key: "exam",
    label: "Exam Mode",
    icon: "clock",
  },
  {
    key: "mistakes",
    label: "My Mistakes",
    icon: "x-octagon",
  },
  {
    key: "myClass",
    label: "My Class",
    icon: "grid",
  },
];
const ROUTE_OF: Record<string, string> = {
  progress: "Progress",
  exam: "Exam",
  mistakes: "Mistakes",
};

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
  const lastClass = useStore(lastClassStore);
  const [pickFor, setPickFor] = useState<string | null>(null);
  const active = footerTabOf(routeName);

  const open = (key: string, c: string) => {
    lastClassStore.set(c);
    if (key === "myClass") {
      followClass(c);
      leave(() =>
        navigation.reset({
          index: 1,
          routes: [{ name: "ClassSelector" }, { name: CLASS_ROUTE[c] }],
        }),
      );
    } else leave(() => navigation.navigate(ROUTE_OF[key], { className: c }));
  };
  const press = (key: string) => {
    // the class of the screen in front, else the class opened last, else ask once
    const c = (key === "myClass" ? lastClass || cls : cls || lastClass) || "";
    if (c && CLASS_ROUTE[c]) open(key, c);
    else setPickFor(key);
  };

  const tab = (t: (typeof TABS)[number]) => {
    const on = active === t.key;
    const colour = (p.mode === "light" ? FOOTER_COLOURS_LIGHT : FOOTER_COLOURS)[
      t.key
    ];
    return (
      <Pressy
        key={t.key}
        onPress={() => press(t.key)}
        scaleTo={0.9}
        style={styles.tab}
        accessibilityRole="tab"
        accessibilityState={{ selected: on }}
        accessibilityLabel={t.label}
      >
        <View
          style={[
            styles.pill,
            land && styles.pillLand,
            on && { backgroundColor: withAlpha(colour, 0.14) },
          ]}
        >
          <Feather name={t.icon} size={land ? 18 : 21} color={colour} />
        </View>
        <T
          size={10.5}
          weight={on ? "bold" : "semi"}
          color={on ? colour : p.text2}
          numberOfLines={1}
          maxFontSizeMultiplier={1}
        >
          {t.label}
        </T>
      </Pressy>
    );
  };

  const ring = land ? 54 : 64;
  return (
    <View
      style={[
        styles.footer,
        {
          backgroundColor: p.surface,
          borderTopColor: p.line,
          paddingBottom: Math.max(insets.bottom, land ? 4 : 8),
          paddingTop: land ? 4 : 7,
          paddingLeft: insets.left + 4,
          paddingRight: insets.right + 4,
        },
      ]}
    >
      {tab(TABS[0])}
      {tab(TABS[1])}
      <Pressy
        onPress={onHome}
        scaleTo={0.92}
        style={styles.tab}
        accessibilityRole="tab"
        accessibilityLabel="Home"
      >
        <View
          style={[
            styles.homeRing,
            {
              width: ring,
              height: ring,
              borderRadius: ring / 2,
              marginTop: land ? -20 : -28,
              backgroundColor: p.surface,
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
          size={10.5}
          weight="bold"
          color={accentText(p)}
          style={{ marginTop: -2 }}
          maxFontSizeMultiplier={1}
        >
          Home
        </T>
      </Pressy>
      {tab(TABS[2])}
      {tab(TABS[3])}

      <Popup
        visible={!!pickFor}
        onClose={() => setPickFor(null)}
        title="Choose your class"
        subtitle="My Progress, Exam Mode, My Mistakes and My Class open for this class"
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

/* ───────────── Search: the existing Search screen as a centred pop-up ───────────── */

function SearchPopup({
  p,
  children,
}: {
  p: Palette;
  children: React.ReactNode;
}) {
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  return (
    <View
      style={[
        styles.searchScrim,
        {
          backgroundColor: p.scrim,
          paddingTop: insets.top + 14,
          paddingBottom: insets.bottom + 14,
          paddingLeft: insets.left + 12,
          paddingRight: insets.right + 12,
        },
      ]}
    >
      <Pressable
        style={StyleSheet.absoluteFill}
        onPress={() => navigation.goBack()}
        accessibilityLabel="Close search"
      />
      <View
        style={[styles.searchCard, { borderColor: withAlpha("#FFFFFF", 0.14) }]}
      >
        <View style={styles.searchHead}>
          <Feather name="search" size={18} color="#8C9EFF" />
          <T weight="bold" size={17} color="#FFFFFF" style={{ flex: 1 }}>
            Search
          </T>
          <Pressy
            onPress={() => navigation.goBack()}
            hitSlop={8}
            style={styles.searchClose}
            accessibilityLabel="Close"
          >
            <Feather name="x" size={17} color="#C3CADB" />
          </Pressy>
        </View>
        <View style={{ flex: 1 }}>{children}</View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1 },
  content: { flex: 1 },
  header: {
    borderBottomWidth: 1,
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 4,
    zIndex: 10,
  },
  bar: { flexDirection: "row", alignItems: "center" },
  side: { flexDirection: "row", alignItems: "center", minWidth: 84, zIndex: 2 },
  sideRight: { justifyContent: "flex-end", gap: 8 },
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
  subline: {
    flexDirection: "row",
    alignItems: "center",
    height: 36,
    borderTopWidth: StyleSheet.hairlineWidth,
    paddingLeft: 2,
  },
  search: {
    width: 36,
    height: 34,
    alignItems: "center",
    justifyContent: "center",
  },
  subTitle: { position: "absolute", left: 48, right: 48, alignItems: "center" },
  subRight: { marginLeft: "auto" },
  title: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 15,
    lineHeight: 20,
    includeFontPadding: false,
  },
  urduTitle: { fontFamily: URDU_FONT_BOLD, writingDirection: "rtl" },
  aa: {
    width: 32,
    height: 30,
    borderRadius: 15,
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
  searchScrim: { flex: 1, alignItems: "center", justifyContent: "center" },
  searchCard: {
    width: "100%",
    maxWidth: 560,
    flex: 1,
    maxHeight: 720,
    borderRadius: 28,
    borderWidth: 1,
    backgroundColor: READING_BG,
    overflow: "hidden",
  },
  searchHead: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 4,
  },
  searchClose: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(255,255,255,0.08)",
  },
});
