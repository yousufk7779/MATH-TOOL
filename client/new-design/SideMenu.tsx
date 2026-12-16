/**
 * NEW DESIGN side menu (☰ in the header): slides in from the left.
 * Photo + name (saved only on this phone), preferences, Share App (the EXISTING ShareModal),
 * About (the EXISTING About page), version.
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
import { ACCENT } from "@/new-design/theme";
import { useStore, profileStore } from "@/new-design/prefs";
import { pickPhoto } from "@/new-design/photo";
import { navRef } from "@/new-design/nav";
import { PreferenceRows, Row } from "@/new-design/Settings";
import { Avatar, Pressy, T, usePalette } from "@/new-design/ui";

const sameerPhoto = require("../../assets/images/sameer-photo.jpg");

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
              <T size={12} color={p.text3}>
                {name ? "My profile" : "Tap to add your name"}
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
          <Row
            icon="user"
            colour="#4F8BFF"
            label="Profile"
            onPress={() => go("Profile")}
          />
          <View style={[styles.line, { backgroundColor: p.line }]} />
          <PreferenceRows />
          <View style={[styles.line, { backgroundColor: p.line }]} />
          <Row
            icon="share-2"
            colour="#FF7EB3"
            label="Share App"
            onPress={onShare}
          />
          <Row
            colour="#00C6FF"
            label="About"
            sub="Sameer Sir · Founder & Educator"
            onPress={() => go("AboutEducator")}
            left={
              <Image
                source={sameerPhoto}
                style={[styles.sameer, { borderColor: p.line }]}
              />
            }
          />
          <T size={11.5} color={p.text3} style={styles.version}>
            {`JiGUU · version ${Constants.expoConfig?.version ?? ""} · new design (trial)`}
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
    backgroundColor: ACCENT[1],
    alignItems: "center",
    justifyContent: "center",
  },
  line: { height: 1, marginVertical: 6 },
  sameer: { width: 34, height: 34, borderRadius: 17, borderWidth: 1 },
  version: { textAlign: "center", marginTop: 16 },
});
