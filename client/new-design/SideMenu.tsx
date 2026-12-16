/**
 * NEW DESIGN side menu (☰ in the header): slides in from the left. App items only, nothing that
 * repeats the footer, the class screen or About (owner's list, 2026-12-16):
 * photo + name (saved only on this phone) · Light theme · Share app (the EXISTING ShareModal) ·
 * Rate / Update on Play Store · Privacy Policy (jiguuedtech.com) · About (the EXISTING page) · version.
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
import { PINK } from "@/new-design/theme";
import { useStore, profileStore } from "@/new-design/prefs";
import { pickPhoto } from "@/new-design/photo";
import { navRef } from "@/new-design/nav";
import { Row, ThemeRow } from "@/new-design/Settings";
import { Avatar, Pressy, T, usePalette } from "@/new-design/ui";

const sameerPhoto = require("../../assets/images/sameer-photo.jpg");
const PLAY_STORE =
  "https://play.google.com/store/apps/details?id=com.jiguu.mathtool";
const PRIVACY = "https://jiguuedtech.com/privacy/";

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
      />
      <ShareModal visible={share} onClose={() => setShare(false)} />
    </Ctx.Provider>
  );
}

function Drawer({
  visible,
  onClose,
  onShare,
}: {
  visible: boolean;
  onClose: () => void;
  onShare: () => void;
}) {
  const p = usePalette();
  const { name } = useStore(profileStore);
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
        <View
          style={[
            styles.top,
            { paddingTop: insets.top + 18, borderBottomColor: p.line },
          ]}
        >
          <View style={styles.who}>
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
            >
              <T weight="bold" size={17} color={p.text} numberOfLines={1}>
                {name || "Your name"}
              </T>
            </Pressy>
          </View>
        </View>

        <ScrollView
          contentContainerStyle={{
            paddingHorizontal: 18,
            paddingVertical: 8,
            paddingBottom: insets.bottom + 18,
          }}
          showsVerticalScrollIndicator={false}
        >
          <ThemeRow />
          <View style={[styles.line, { backgroundColor: p.line }]} />
          <Row
            icon="share-2"
            colour="#FF7EB3"
            label="Share app"
            onPress={onShare}
          />
          <Row
            icon="star"
            colour="#FFB300"
            label="Rate / Update on Play Store"
            onPress={() => {
              onClose();
              Linking.openURL(PLAY_STORE).catch(() => {});
            }}
          />
          <Row
            icon="shield"
            colour="#2ED19A"
            label="Privacy Policy"
            onPress={() => {
              onClose();
              Linking.openURL(PRIVACY).catch(() => {});
            }}
          />
          <Row
            colour="#00C6FF"
            label="About"
            sub="Sameer Sir · Founder & Educator"
            onPress={() => go("AboutEducator")}
            left={<SameerPhoto />}
          />
          <T size={11.5} color={p.text3} style={styles.version}>
            {`JiGUU · version ${Constants.expoConfig?.version ?? ""}`}
          </T>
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
  top: { paddingHorizontal: 18, paddingBottom: 16, borderBottomWidth: 1 },
  who: { flexDirection: "row", alignItems: "center", gap: 14 },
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
  line: { height: 1, marginVertical: 6 },
  sameer: { overflow: "hidden", backgroundColor: "#F2F3F5" },
  version: { textAlign: "center", marginTop: 16 },
});
