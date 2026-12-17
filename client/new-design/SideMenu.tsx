/**
 * NEW DESIGN side menu (☰ in the header): slides in from the left (owner, round 3):
 *   top:    photo (tap to pick one) and the name
 *   rows:   My Profile · Dark theme · Share app · Rate / Update on Play Store · Privacy Policy ·
 *           Help Desk · About, as one neat group
 *   middle: Today's Quote (one a day, offline), centred in the space that is left
 *   bottom: the JiGUU logo with its tagline, and the version
 * Play Store and Privacy Policy check the internet first; offline, the app stays where it is and a
 * pop-up asks to connect. Help Desk opens nothing: it shows the support address with a Copy button.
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
import * as Clipboard from "expo-clipboard";

import { ShareModal } from "@/components/ShareModal";
import { ACCENT, PINK, withAlpha } from "@/new-design/theme";
import { LinearGradient } from "expo-linear-gradient";
import { quoteOfToday } from "@/new-design/quotes";
import { useStore, profileStore } from "@/new-design/prefs";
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
const SUPPORT = "support@jiguuedtech.com";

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
  const pal = usePalette();
  const [visible, setVisible] = useState(false);
  const [share, setShare] = useState(false);
  const [offline, setOffline] = useState(false);
  const [contact, setContact] = useState(false);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);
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
        onContact={() => {
          setVisible(false);
          setCopied(false);
          setContact(true);
        }}
      />
      {/* keyed by theme, so the shared card picks up the light or dark colours */}
      <ShareModal
        key={pal.mode}
        visible={share}
        onClose={() => setShare(false)}
      />
      <Popup
        visible={offline}
        onClose={() => setOffline(false)}
        title="Please connect to the internet."
      >
        <PinkButton label="OK" onPress={() => setOffline(false)} />
      </Popup>
      <Popup
        visible={contact}
        onClose={() => setContact(false)}
        title="Help Desk"
        titleColor={PINK}
        titleIcon="headphones"
        centred
      >
        <ContactBody
          copied={copied}
          onCopy={() => {
            Clipboard.setStringAsync(SUPPORT)
              .then(() => setCopied(true))
              .catch(() => {});
          }}
        />
      </Popup>
    </Ctx.Provider>
  );
}

function ContactBody({
  copied,
  onCopy,
}: {
  copied: boolean;
  onCopy: () => void;
}) {
  const p = usePalette();
  // colourful (owner, 2026-12-17): a pink mail badge, and the address in pink on a soft pink strip
  return (
    <View>
      <View style={styles.mailHead}>
        <LinearGradient colors={ACCENT} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={styles.mailBadge}>
          <Feather name="mail" size={17} color="#FFFFFF" />
        </LinearGradient>
        <View style={{ flex: 1 }}>
          <T size={15} weight="bold" color={PINK}>
            Write to Sameer Sir
          </T>
          <T size={12.5} color={p.text2}>
            He is always happy to help you.
          </T>
        </View>
      </View>
      <T
        selectable
        weight="bold"
        size={16}
        color={PINK}
        style={[styles.mail, { backgroundColor: withAlpha(PINK, p.mode === "dark" ? 0.14 : 0.08), borderColor: withAlpha(PINK, 0.35) }]}
        // one line, never split: shrinks on a narrow phone instead
        numberOfLines={1}
        adjustsFontSizeToFit
        minimumFontScale={0.6}
        maxFontSizeMultiplier={1}
      >
        {SUPPORT}
      </T>
      <PinkButton
        label={copied ? "Copied" : "Copy"}
        icon={copied ? "check" : "copy"}
        onPress={onCopy}
      />
    </View>
  );
}

/** Today's Quote: a soft card with a thin pink line on the left */
function QuoteCard() {
  const p = usePalette();
  // the day's quote; at 12 midnight the next one comes by itself, even with the app left open
  const [quote, setQuote] = useState(() => quoteOfToday());
  useEffect(() => {
    let t: ReturnType<typeof setTimeout>;
    const next = () => {
      const now = new Date();
      const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 1);
      t = setTimeout(() => {
        setQuote(quoteOfToday());
        next();
      }, midnight.getTime() - now.getTime());
    };
    setQuote(quoteOfToday()); // the menu opened on a new day
    next();
    return () => clearTimeout(t);
  }, []);
  const [text, author] = quote;
  // once a name is saved in the profile, two lines (owner, 2026-12-17): "Hello, <Name>" on its own line,
  // then "TODAY'S QUOTE FOR YOU"
  const word = useStore(profileStore).name.trim().split(/\s+/)[0] || "";
  const first = word ? word.charAt(0).toUpperCase() + word.slice(1) : "";
  return (
    <View
      style={[
        styles.quote,
        {
          backgroundColor: withAlpha(PINK, p.mode === "dark" ? 0.1 : 0.06),
          borderLeftColor: PINK,
        },
      ]}
    >
      {first ? (
        <T size={16} weight="bold" color={p.text} numberOfLines={1} style={styles.quoteHello}>
          {"Hello, "}
          <T size={16} weight="bold" color={PINK}>
            {first}
          </T>
        </T>
      ) : null}
      <T size={11} weight="bold" color={PINK} style={styles.quoteHead}>
        {first ? "TODAY'S QUOTE FOR YOU" : "TODAY'S QUOTE"}
      </T>
      <T size={13} color={p.text} style={styles.quoteText}>
        {text}
      </T>
      {author ? (
        <T size={11.5} color={p.text3} style={{ marginTop: 4 }}>
          {author}
        </T>
      ) : null}
    </View>
  );
}

function Drawer({
  visible,
  onClose,
  onShare,
  onWeb,
  onContact,
}: {
  visible: boolean;
  onClose: () => void;
  onShare: () => void;
  onWeb: (url: string) => Promise<void>;
  onContact: () => void;
}) {
  const p = usePalette();
  const { name } = useStore(profileStore);
  const [checking, setChecking] = useState<string | null>(null);
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const W = Math.min(310, width * 0.84);
  const x = useSharedValue(-W);
  // slides in (260 ms); closing is instant, so a tap on a row acts at once
  useEffect(() => {
    x.set(visible ? withTiming(0, { duration: 260 }) : -W);
  }, [visible, x, W]);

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
          {/* top: photo and name */}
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
            <View style={{ flex: 1 }}>
              <T weight="bold" size={17} color={p.text} numberOfLines={1}>
                {name || "Add your name"}
              </T>
            </View>
          </View>

          {/* the rows: one neat group */}
          <View style={styles.rows}>
            <Row
              tall
              icon="user"
              colour="#FF7EB6"
              label="My Profile"
              onPress={() => go("Profile")}
            />
            <ThemeRow tall />
            <Row
              tall
              icon="share-2"
              colour="#2ED19A"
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
              colour="#14A6E0"
              label="Privacy Policy"
              onPress={() => web(PRIVACY)}
              busy={checking === PRIVACY}
            />
            <Row
              tall
              icon="mail"
              colour="#FFA449"
              label="Help Desk"
              onPress={onContact}
            />
            <Row
              tall
              colour="#00C6FF"
              label="About"
              sub="Sameer Sir · Founder & Educator"
              onPress={() => go("AboutEducator")}
              left={<SameerPhoto size={38} />}
            />
          </View>

          {/* the space that is left goes around the quote */}
          <View style={styles.middle}>
            <QuoteCard />
          </View>

          {/* bottom: logo, tagline, version */}
          <View style={styles.bottom}>
            <NdLogo p={p} land />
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
  rows: { paddingTop: 8, gap: 4 },
  middle: { flexGrow: 1, justifyContent: "center", paddingVertical: 14 },
  quote: {
    borderLeftWidth: 3,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 14,
  },
  quoteHello: { marginBottom: 2, textAlign: "center" },
  quoteHead: { letterSpacing: 1, marginBottom: 4, textAlign: "center" },
  quoteText: { lineHeight: 19, fontStyle: "italic" },
  mailHead: { flexDirection: "row", alignItems: "center", gap: 10, marginBottom: 10 },
  mailBadge: { width: 32, height: 32, borderRadius: 16, alignItems: "center", justifyContent: "center" },
  mail: {
    marginBottom: 16,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
    borderWidth: 1,
    textAlign: "center",
    overflow: "hidden",
  },
  bottom: { alignItems: "center", paddingTop: 4 },
  sameer: { overflow: "hidden", backgroundColor: "#F2F3F5" },
  version: { textAlign: "center", marginTop: 6 },
});
