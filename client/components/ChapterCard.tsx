import React, { memo, useState, useCallback } from "react";
import { StyleSheet, Pressable, View } from "react-native";
import { lightImpact } from "@/utils/haptics";
import { URDU_FONT, urduTextBox } from "@/utils/urduFont";
import Feather from "@expo/vector-icons/Feather";
import { LinearGradient } from "expo-linear-gradient";

import { ThemedText } from "@/components/ThemedText";
import {
  BorderRadius,
  Spacing,
  JiguuColors,
  Typography,
} from "@/constants/theme";

interface ChapterCardProps {
  number: number;
  name: string;
  color?: string;
  colors?: string[];
  onPress?: () => void;
  testID?: string;
  isAvailable?: boolean;
  /** Strip Android font padding so the number and title sit exactly in the vertical centre (English lists). */
  centerLabel?: boolean;
  /** Urdu chapter: Nastaliq title, right-to-left row (number on the right). Font must be loaded by the screen. */
  urdu?: boolean;
  /** Grid cell (landscape lists): fill the row, so cards side by side are the same height */
  fill?: boolean;
}

const HONORIFIC = "ﷺ";

export const ChapterCard = memo(function ChapterCard({
  number,
  name,
  color = JiguuColors.realNumbers,
  colors,
  onPress,
  testID,
  isAvailable = true,
  centerLabel = false,
  urdu = false,
  fill = false,
}: ChapterCardProps) {
  const [isPressed, setIsPressed] = useState(false);
  const hasHonorific = urdu && name.includes(HONORIFIC);
  // A title that starts with Nastaliq ک / گ (e.g. "کشمیر"): the letter's stroke reaches ~0.4× the font size past
  // the right (start) edge of the right-aligned text box, where Android cuts it off. Four no-break spaces at the
  // start move the word just inside the box; all other titles are untouched.
  const shownName = urdu && /^[کگ]/.test(name) ? "\u00A0\u00A0\u00A0\u00A0" + name : name;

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

  const backgroundColors =
    colors ||
    (isAvailable
      ? [color, color + "99"]
      : [JiguuColors.surface, JiguuColors.surface]);

  const isGlossy = backgroundColors[0] === "#FFA726";

  return (
    <Pressable
      testID={testID}
      onPress={isAvailable ? handlePress : undefined}
      onPressIn={isAvailable ? handlePressIn : undefined}
      onPressOut={isAvailable ? handlePressOut : undefined}
      style={({ pressed }) => [
        styles.cardContainer,
        fill && styles.fill,
        !isAvailable && styles.cardDisabled,
        pressed && styles.cardPressed,
        isGlossy && {
          shadowColor: "#FFA726",
          shadowOpacity: 0.8,
          shadowRadius: 15,
          elevation: 15,
        },
      ]}
    >
      <View style={[styles.cardWrapper, fill && styles.fill]}>
        <LinearGradient
          colors={backgroundColors as any}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={styles.card}
        >
          <View style={[styles.borderInner, urdu && styles.urduRow]}>
            <View style={[styles.numberContainer, urdu && styles.urduNumber]}>
              <ThemedText style={[styles.number, centerLabel && styles.labelCentered]} maxFontSizeMultiplier={1.15}>
                {number}
              </ThemedText>
            </View>
            <View style={[styles.nameContainer, centerLabel && styles.nameContainerCentered]}>
              <ThemedText
                style={[styles.name, centerLabel && styles.labelCentered, urdu && styles.urduName, urdu && hasHonorific && styles.urduNameHonorific]}
                numberOfLines={2}
                maxFontSizeMultiplier={1.18}
              >
                {urdu && hasHonorific
                  ? shownName.split(HONORIFIC).map((part, i) => (
                      <React.Fragment key={i}>
                        {i > 0 && <ThemedText style={styles.urduHonorific}>{HONORIFIC}</ThemedText>}
                        {part}
                      </React.Fragment>
                    ))
                  : shownName}
              </ThemedText>
            </View>
            {!isAvailable && (
              <View style={styles.chevronIcon}>
                <Feather name="lock" size={20} color="rgba(255,255,255,0.6)" />
              </View>
            )}
          </View>
        </LinearGradient>
        {isGlossy && <View style={styles.glossOverlay} />}
      </View>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  cardContainer: {
    borderRadius: BorderRadius.xl, // Matching the rounded shape in SS
    overflow: "hidden",
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  card: {
    flex: 1,
    padding: 2, // Space for "outer" feeling
  },
  borderInner: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: Spacing.lg,
    minHeight: 60,
    borderRadius: BorderRadius.xl - 2,
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.3)", // Subtle white inner border like SS
  },
  fill: {
    flex: 1,
  },
  cardPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.98 }],
  },
  cardDisabled: {
    opacity: 0.5,
  },
  numberContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    justifyContent: "center",
    alignItems: "center",
    marginRight: Spacing.md,
  },
  number: {
    ...Typography.h4,
    fontFamily: "NotoSans_700Bold",
    color: "#fff",
    fontSize: 16,
  },
  nameContainer: {
    flex: 1,
  },
  nameContainerCentered: { justifyContent: "center" },
  urduName: {
    fontFamily: URDU_FONT,
    // room inside the title for the tall Nastaliq ک (e.g. "کشمیر")
    ...urduTextBox(15, 34, 1.95, 0.45),
    textTransform: "none",
    textAlign: "right",
    writingDirection: "rtl",
  },
  // Titles with ﷺ: the ligature is very tall and wide in Nastaliq, so it is drawn smaller and the line given more room
  urduNameHonorific: { fontSize: 14, lineHeight: 42 },
  urduHonorific: { fontFamily: URDU_FONT, fontSize: 11, color: "#fff" },
  urduRow: { flexDirection: "row-reverse" },
  urduNumber: { marginRight: 0, marginLeft: Spacing.md },
  labelCentered: { includeFontPadding: false, textAlignVertical: "center" },
  name: {
    ...Typography.body,
    color: "#fff",
    fontFamily: "NotoSans_400Regular",
    fontSize: 15,
    textTransform: "uppercase", // Match SS style
  },
  chevronIcon: {
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: Spacing.sm,
  },
  chevronTop: {
    position: "absolute",
    top: 6,
    width: 10,
    height: 2.5,
    backgroundColor: "#fff",
    borderRadius: 2,
    transform: [{ rotate: "45deg" }],
  },
  chevronBottom: {
    position: "absolute",
    bottom: 6,
    width: 10,
    height: 2.5,
    backgroundColor: "#fff",
    borderRadius: 2,
    transform: [{ rotate: "-45deg" }],
  },
  cardWrapper: {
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
