import React, { memo, useCallback, useState } from "react";
import { StyleSheet, Pressable, ViewStyle, View } from "react-native";
import { lightImpact } from "@/utils/haptics";
import { URDU_FONT_BOLD, urduTextBox } from "@/utils/urduFont";
import { LinearGradient } from "expo-linear-gradient";
import { useIsLandscape } from "@/hooks/useIsLandscape";

import { ThemedText } from "@/components/ThemedText";
import {
  BorderRadius,
  Spacing,
  JiguuColors,
  Typography,
} from "@/constants/theme";

interface ColorButtonProps {
  title: string;
  icon?: string;
  color?: string;
  colors?: string[];
  onPress?: () => void;
  style?: ViewStyle;
  testID?: string;
  glow?: boolean;
  /** Strip Android font padding so the label and icon sit exactly in the vertical centre (English screens). */
  centerLabel?: boolean;
  /** Urdu title: Nastaliq font, right-to-left, no upper-casing (font must be loaded by the screen). */
  urdu?: boolean;
}

export const ColorButton = memo(function ColorButton({
  title,
  icon,
  color,
  colors,
  onPress,
  style,
  testID,
  glow = true,
  centerLabel = false,
  urdu = false,
}: ColorButtonProps) {
  const [isPressed, setIsPressed] = useState(false);
  // landscape: a little shorter, with the icon closer to the edge, so menus fit the short screen
  // and labels have more room in side-by-side buttons (Urdu keeps its height for tall Nastaliq letters)
  const slim = useIsLandscape() && !urdu;

  const handlePressIn = useCallback(() => {
    setIsPressed(true);
  }, []);

  const handlePressOut = useCallback(() => {
    setIsPressed(false);
  }, []);

  const handlePress = useCallback(() => {
    lightImpact();
    onPress?.();
  }, [onPress]);

  const backgroundColors = (colors ||
    (color ? [color, color] : JiguuColors.primaryGradient)) as any;
  const shadowColor = backgroundColors[0] || "#000";

  const isGlossy =
    backgroundColors[0] === "#FFA726" ||
    backgroundColors[0] === "#7CFF00" ||
    backgroundColors[0] === "#FF4DA6" ||
    backgroundColors[0] === "#FF1744" ||
    backgroundColors[0] === "#43A047";

  return (
    <Pressable
      testID={testID}
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={({ pressed }) => [
        styles.buttonContainer,
        slim && styles.buttonSlim,
        {
          shadowColor: isGlossy
            ? backgroundColors[0]
            : glow
              ? shadowColor
              : "#000",
          shadowOpacity: isGlossy ? 0.8 : glow ? 0.6 : 0.25,
          shadowRadius: isGlossy ? 15 : glow ? 10 : 3.84,
          elevation: isGlossy ? 15 : glow ? 12 : 4,
          transform: [{ scale: pressed ? 0.95 : 1 }],
        },
        style,
      ]}
    >
      <View style={styles.buttonWrapper}>
        <LinearGradient
          colors={backgroundColors}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={styles.gradient}
        >
          <View
            style={[
              styles.borderInner,
              {
                borderColor: isGlossy
                  ? "rgba(255,255,255,0.8)"
                  : "rgba(255,255,255,0.3)",
              },
            ]}
          >
            {icon ? (
              <View style={[styles.iconWrapper, slim && styles.iconWrapperSlim, centerLabel && styles.iconWrapperCentered]}>
                <ThemedText style={[styles.iconText, centerLabel && styles.labelCentered]} maxFontSizeMultiplier={1.12}>
                  {icon}
                </ThemedText>
              </View>
            ) : null}
            <ThemedText
              style={[styles.buttonText, icon ? { paddingHorizontal: slim ? 30 : 36 } : null, centerLabel && styles.labelCentered, urdu && styles.urduLabel]}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.72}
              maxFontSizeMultiplier={1.12}
            >
              {title.replace(/ /g, "\u00A0")}
            </ThemedText>
          </View>
        </LinearGradient>
        {isGlossy && <View style={styles.glossOverlay} />}
      </View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  buttonContainer: {
    width: "100%",
    minHeight: Spacing.buttonHeight + 4,
    borderRadius: BorderRadius.xl,
    shadowOffset: { width: 0, height: 4 },
  },
  gradient: {
    flex: 1,
    padding: 2,
  },
  borderInner: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: BorderRadius.xl - 2,
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.3)",
    paddingHorizontal: 12,
  },
  iconWrapper: {
    position: "absolute",
    left: 16,
    width: 32,
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
  },
  iconWrapperCentered: { top: 0, bottom: 0 },
  buttonSlim: { minHeight: 50 },
  iconWrapperSlim: { left: 8 },
  labelCentered: { includeFontPadding: false, textAlignVertical: "center" },
  urduLabel: {
    fontFamily: URDU_FONT_BOLD,
    // room inside the label for the tall Nastaliq ک / ل
    ...urduTextBox(17, 36, 1.9, 0.7),
    textTransform: "none",
    writingDirection: "rtl",
    includeFontPadding: false,
    textAlignVertical: "center",
  },
  iconText: {
    fontSize: 22,
  },
  buttonText: {
    ...Typography.button,
    color: JiguuColors.textOnColor,
    fontSize: 18,
    width: "100%",
    textAlign: "center",
    textTransform: "uppercase",
  },
  buttonWrapper: {
    flex: 1,
    borderRadius: BorderRadius.xl,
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
