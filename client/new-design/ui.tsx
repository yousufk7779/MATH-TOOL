/**
 * NEW DESIGN building blocks: theme hook, press effect, the one pop-up style, the profile photo ring.
 */
import React, { ReactNode } from "react";
import {
  ActivityIndicator,
  Image,
  Modal,
  Pressable,
  PressableProps,
  ScrollView,
  StyleProp,
  StyleSheet,
  Text,
  TextProps,
  View,
  ViewStyle,
  useWindowDimensions,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Feather from "@expo/vector-icons/Feather";

import { lightImpact } from "@/utils/haptics";
import {
  ACCENT,
  DARK,
  FONT,
  LIGHT,
  PINK,
  Palette,
  accentText,
} from "@/new-design/theme";
import { useStore, profileStore, themeStore } from "@/new-design/prefs";

/** The palette of the chosen theme (dark by default) */
export function usePalette(): Palette {
  return useStore(themeStore) === "light" ? LIGHT : DARK;
}

/** Text in Noto Sans that never grows past 1.15× with the phone's font setting (owner: a large system
 * font must never cut or distort the design) */
export function T({
  style,
  weight = "regular",
  color,
  size,
  ...rest
}: TextProps & {
  weight?: keyof typeof FONT;
  color?: string;
  size?: number;
}) {
  return (
    <Text
      maxFontSizeMultiplier={1.15}
      {...rest}
      style={[{ fontFamily: FONT[weight], color, fontSize: size }, style]}
    />
  );
}

/** Pressable with the calm press effect: slight scale-down and a light haptic tick */
export function Pressy({
  style,
  scaleTo = 0.96,
  onPress,
  children,
  ...rest
}: Omit<PressableProps, "style"> & {
  style?: StyleProp<ViewStyle>;
  scaleTo?: number;
  children?: ReactNode;
}) {
  return (
    <Pressable
      {...rest}
      onPress={(e) => {
        lightImpact();
        onPress?.(e);
      }}
      style={({ pressed }) => [
        style,
        pressed && { transform: [{ scale: scaleTo }] },
      ]}
    >
      {children}
    </Pressable>
  );
}

/** One pop-up style for the whole new design: a centred card that only fades in and out */
export function Popup({
  visible,
  onClose,
  title,
  subtitle,
  children,
  maxWidth = 420,
  titleColor,
  titleIcon,
  centred = false,
}: {
  visible: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  children?: ReactNode;
  maxWidth?: number;
  /** the title's colour (default: the text colour) */
  titleColor?: string;
  /** a small icon before the title, in the title's colour */
  titleIcon?: React.ComponentProps<typeof Feather>["name"];
  /** the title in the middle (the close button stays at the right) */
  centred?: boolean;
}) {
  const p = usePalette();
  const { height } = useWindowDimensions();
  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={onClose}
      statusBarTranslucent
    >
      <Pressable
        style={[styles.scrim, { backgroundColor: p.scrim }]}
        onPress={onClose}
      >
        <Pressable
          onPress={() => {}}
          style={[
            styles.card,
            {
              maxWidth,
              maxHeight: height - 48,
              backgroundColor: p.surface,
              borderColor: p.line,
            },
          ]}
        >
          <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
            {title ? (
              <View style={styles.titleRow}>
                {/* as wide as the close button, so a centred title sits in the true middle */}
                {centred ? <View style={{ width: 34 }} /> : null}
                <View style={{ flex: 1 }}>
                  <View style={[styles.titleLine, centred && { justifyContent: "center" }]}>
                    {titleIcon ? (
                      // a small round badge in the title's colour, the icon in white
                      <View style={[styles.titleBadge, { backgroundColor: titleColor ?? p.text }]}>
                        <Feather name={titleIcon} size={15} color="#FFFFFF" />
                      </View>
                    ) : null}
                    <T
                      weight="bold"
                      size={19}
                      color={titleColor ?? p.text}
                      style={[styles.title, centred && { textAlign: "center" }]}
                    >
                      {title}
                    </T>
                  </View>
                  {subtitle ? (
                    <T size={13.5} color={p.text2} style={styles.subtitle}>
                      {subtitle}
                    </T>
                  ) : null}
                </View>
                <Pressy
                  onPress={onClose}
                  hitSlop={8}
                  style={[
                    styles.close,
                    { backgroundColor: p.surface2, borderColor: p.line },
                  ]}
                  accessibilityLabel="Close"
                >
                  <Feather name="x" size={17} color={p.text2} />
                </Pressy>
              </View>
            ) : null}
            {children}
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

/** Profile photo: a very thin solid JiGUU-pink ring, the student's photo or a simple head outline */
export function Avatar({
  size = 36,
  uri,
}: {
  size?: number;
  /** a photo to show in place of the saved one (My Profile: the picked photo before Save) */
  uri?: string | null;
}) {
  const p = usePalette();
  const saved = useStore(profileStore).photo;
  const photo = uri || saved;
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        borderWidth: size >= 56 ? 1.5 : 1.25,
        borderColor: PINK,
        backgroundColor: p.surface,
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
      }}
    >
      {photo ? (
        <Image
          key={photo}
          source={{ uri: photo }}
          style={{ width: "100%", height: "100%" }}
        />
      ) : (
        <Feather name="user" size={size * 0.5} color={accentText(p)} />
      )}
    </View>
  );
}

/** The one main action button of the new design (Start exam, Save, OK …): JiGUU pink */
export function PinkButton({
  label,
  onPress,
  icon,
  disabled,
  loading,
  style,
}: {
  label: string;
  onPress: () => void;
  icon?: keyof typeof Feather.glyphMap;
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  return (
    <Pressy
      onPress={() => !disabled && !loading && onPress()}
      scaleTo={0.97}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={[{ opacity: disabled ? 0.5 : 1 }, style]}
    >
      <LinearGradient
        colors={ACCENT}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={styles.pinkBtn}
      >
        {loading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <>
            {icon ? <Feather name={icon} size={18} color="#FFFFFF" /> : null}
            <T weight="bold" size={16} color="#FFFFFF">
              {label}
            </T>
          </>
        )}
      </LinearGradient>
    </Pressy>
  );
}

const styles = StyleSheet.create({
  scrim: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  card: {
    width: "100%",
    borderRadius: 28,
    borderWidth: 1,
    padding: 20,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
    marginBottom: 14,
  },
  title: { lineHeight: 26 },
  titleLine: { flexDirection: "row", alignItems: "center", gap: 8 },
  titleBadge: { width: 28, height: 28, borderRadius: 14, alignItems: "center", justifyContent: "center" },
  subtitle: { lineHeight: 19, marginTop: 2 },
  pinkBtn: {
    height: 52,
    borderRadius: 26,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    paddingHorizontal: 24,
  },
  close: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
