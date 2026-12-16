/**
 * NEW DESIGN side menu (☰ in the header): slides in from the left. App items only, nothing that
 * repeats the footer, the class screen or About (owner's list, 2026-12-16):
 *   top:    photo + name, and under it the class and the Daily Challenge streak ("Class 12 · 🔥 5 days")
 *   middle: Light theme · Share app (the EXISTING ShareModal) · Rate / Update on Play Store ·
 *           Privacy Policy (jiguuedtech.com), spread evenly
 *   bottom: About (the EXISTING page, with Sameer Sir's photo) · the JiGUU logo · version
 * Play Store and Privacy Policy check the internet first; offline, the app stays where it is and a
 * pop-up asks to connect.
 */
import React, {
  ReactNode,
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";
import {
  Image,
  Linking,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import Feather from "@expo/vector-icons/Feather";
import Constants from "expo-constants";

import { ShareModal } from "@/components/ShareModal";
import { getDailyStatus } from "@/utils/daily-challenge";
import { PINK } from "@/new-design/theme";
import { useStore, lastClassStore, profileStore } from "@/new-design/prefs";
import { pickPhoto } from "@/new-design/photo";
import { navRef } from "@/new-design/nav";
import { NdLogo } from "@/new-design/Logo";
import { Row, ThemeRow } from "@/new-design/Settings";
import {
  Avatar,
  PinkButton,
  Popup,
  Pressy,
  T,
  usePalette,
} from "@/new-design/ui";

const sameerPhoto = require("../../assets/images/sameer-photo.jpg");
const PLAY_STORE =
  "https://play.google.com/store/apps/details?id=com.jiguu.mathtool";
const PRIVACY = "https://jiguuedtech.com/privacy/";

/** quick internet check (as the About page does): a short request with a timeout */
async function isOnline(): Promise<boolean> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4000);
  try {
    await fetch("https://www.google.com", {
      method: "HEAD",
      cache: "no-store",
      signal: controller.signal,
    });
    return true;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

/** Sameer Sir's photo in a small circle: the whole head, centred, with a little of the shoulders */
function SameerPhoto({ size = 40 }: { size?: number }) {
  // the photo is 1080 × 1337; a little smaller than the circle and a little lower, so the top of the
  // head is not cut by the circle
  const w = size * 0.92;
  return (
    <View
      style={[
        styles.sameer,
        { width: size, height: size, borderRadius: size / 2 },
      ]}
    >
      <Image
        source={sameerPhoto}
        style={{
          position: "absolute",
          width: w,
          height: (w * 1337) / 1080,
          left: (size - w) / 2,
          top: size * 0.07,
        }}
      />
    </View>
  );
}

const Ctx = createContext<{ open: () => void }>({ open: () => {} });
/** opens the side menu */
export const useSideMenu = () => useContext(Ctx);

export function SideMenuProvider({ children }: { children: ReactNode }) {
  const [visible, setVisible] = useState(false);
  const [share, setShare] = useState(false);
  const [offline, setOffline] = useState(false);
  // a web page outside the app: only with internet; offline the student stays on the same screen
  const openWeb = async (url: string) => {
    const ok = await isOnline();
    setVisible(false);
    if (!ok) setOffline(true);
    else Linking.openURL(url).catch(() => {});
  };
  return (
    <Ctx.Provider value={{ open: () => setVisible(true) }}>
      {children}
      <Drawer
        visible={visible}
        onClose={() => setVisible(false)}
        onShare={() => {
          setVisible(false);
          setShare(true);
        }}
        onWeb={openWeb}
      />
      <ShareModal visible={share} onClose={() => setShare(false)} />
      <Popup
        visible={offline}
        onClose={() => setOffline(false)}
        title="Please connect to the internet."
      >
        <PinkButton label="OK" onPress={() => setOffline(false)} />
      </Popup>
    </Ctx.Provider>
  );
}

function Drawer({
  visible,
  onClose,
  onShare,
  onWeb,
}: {
  visible: boolean;
  onClose: () => void;
  onShare: () => void;
  onWeb: (url: string) => Promise<void>;
}) {
  const p = usePalette();
  const { name } = useStore(profileStore);
  const cls = useStore(lastClassStore);
  const [streak, setStreak] = useState(0);
  const [checking, setChecking] = useState<string | null>(null);
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const W = Math.min(310, width * 0.84);
  const x = useSharedValue(-W);
  // slides in (260 ms); closing is instant, so a tap on a row acts at once
  useEffect(() => {
    x.set(visible ? withTiming(0, { duration: 260 }) : -W);
  }, [visible, x, W]);
  // the Daily Challenge streak, read each time the menu opens
  useEffect(() => {
    if (!visible) return;
    let alive = true;
    getDailyStatus()
      .then((s) => alive && setStreak(s.streak || 0))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, [visible]);

  const panel = useAnimatedStyle(() => ({
    transform: [{ translateX: x.get() }],
  }));
  const shade = useAnimatedStyle(() => ({ opacity: 1 + x.get() / W }));

  const go = (route: string, params?: any) => {
    onClose();
    if (navRef.isReady()) navRef.navigate(route, params);
  };
  const web = async (url: string) => {
    if (checking) return;
    setChecking(url);
    await onWeb(url);
    setChecking(null);
  };
  const info = [
    cls,
    streak > 0 ? `🔥 ${streak} ${streak === 1 ? "day" : "days"}` : null,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <Animated.View
        style={[StyleSheet.absoluteFill, { backgroundColor: p.scrim }, shade]}
      >
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={onClose}
          accessibilityLabel="Close menu"
        />
      </Animated.View>
      <Animated.View
        style={[
          styles.panel,
          { width: W, backgroundColor: p.surface, paddingLeft: insets.left },
          panel,
        ]}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scroll,
            { paddingTop: insets.top + 18, paddingBottom: insets.bottom + 14 },
          ]}
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          {/* top: photo, name, class and streak */}
          <View style={[styles.top, { borderBottomColor: p.line }]}>
            <Pressy
              onPress={() => pickPhoto()}
              scaleTo={0.94}
              accessibilityLabel="Change photo"
            >
              <Avatar size={64} />
              <View style={[styles.cam, { borderColor: p.surface }]}>
                <Feather name="camera" size={11} color="#FFFFFF" />
              </View>
            </Pressy>
            <Pressy
              onPress={() => go("Profile")}
              style={{ flex: 1 }}
              scaleTo={0.98}
              accessibilityLabel="My profile"
            >
              <T weight="bold" size={17} color={p.text} numberOfLines={1}>
                {name || "Your name"}
              </T>
              {info ? (
                <T size={13} color={p.text2} numberOfLines={1}>
                  {info}
                </T>
              ) : null}
            </Pressy>
          </View>

          {/* middle: the app items, spread evenly */}
          <View style={styles.middle}>
            <ThemeRow tall />
            <Row
              tall
              icon="share-2"
              colour="#FF7EB3"
              label="Share app"
              onPress={onShare}
            />
            <Row
              tall
              icon="star"
              colour="#FFB300"
              label="Rate / Update on Play Store"
              onPress={() => web(PLAY_STORE)}
              busy={checking === PLAY_STORE}
            />
            <Row
              tall
              icon="shield"
              colour="#2ED19A"
              label="Privacy Policy"
              onPress={() => web(PRIVACY)}
              busy={checking === PRIVACY}
            />
          </View>

          {/* bottom: About, logo, version */}
          <View style={[styles.bottom, { borderTopColor: p.line }]}>
            <Row
              tall
              colour="#00C6FF"
              label="About"
              sub="Sameer Sir · Founder & Educator"
              onPress={() => go("AboutEducator")}
              left={<SameerPhoto />}
            />
            <View style={styles.logo}>
              <NdLogo p={p} land />
            </View>
            <T size={11.5} color={p.text3} style={styles.version}>
              {`Version ${Constants.expoConfig?.version ?? ""}`}
            </T>
          </View>
        </ScrollView>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  panel: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    borderTopRightRadius: 26,
    borderBottomRightRadius: 26,
    overflow: "hidden",
  },
  scroll: { flexGrow: 1, paddingHorizontal: 18 },
  top: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
    paddingBottom: 18,
    borderBottomWidth: 1,
  },
  cam: {
    position: "absolute",
    right: -2,
    bottom: -2,
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    backgroundColor: PINK,
    alignItems: "center",
    justifyContent: "center",
  },
  middle: {
    flexGrow: 1,
    justifyContent: "space-evenly",
    paddingVertical: 10,
    minHeight: 260,
  },
  bottom: { borderTopWidth: 1, paddingTop: 8 },
  sameer: { overflow: "hidden", backgroundColor: "#F2F3F5" },
  logo: { alignItems: "center", marginTop: 14 },
  version: { textAlign: "center", marginTop: 6 },
});
