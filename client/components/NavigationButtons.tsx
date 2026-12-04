import React, { memo, useCallback } from "react";
import { StyleSheet, Pressable, View } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { lightImpact } from "@/utils/haptics";
import Feather from "@expo/vector-icons/Feather";
import { LinearGradient } from "expo-linear-gradient";

import { ThemedText } from "@/components/ThemedText";
import { Spacing, JiguuColors, BorderRadius } from "@/constants/theme";
import { RootStackParamList } from "@/navigation/RootStackNavigator";
import { URDU_FONT, URDU_FONT_BOLD, urduTextBox } from "@/utils/urduFont";
import { useIsLandscape } from "@/hooks/useIsLandscape";
import { JiguuLogo } from "@/components/JiguuLogo";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

interface NavigationButtonsProps {
  title?: string;
  titleColor?: string;
  hideHomeButton?: boolean;
  /** Urdu subject screens: captions "واپس" / "ہوم" and the title in Nastaliq (positions unchanged). */
  urdu?: boolean;
  /** Called before Back/Home leave the screen; call `proceed` to continue (e.g. after a "quit quiz?" prompt). */
  confirmLeave?: (proceed: () => void) => void;
  /** No longer used for Home (Home always opens the class selector); kept so existing callers still compile. */
  homeRoute?: keyof RootStackParamList;
  /** Landscape reading pages: this bar also stands in for the logo header (small logo in the centre when
   *  there is no title) and carries an extra button (e.g. "Aa") beside Home. */
  asHeader?: boolean;
  extra?: React.ReactNode;
}

export const NavigationButtons = memo(function NavigationButtons({
  title,
  titleColor,
  hideHomeButton,
  confirmLeave,
  urdu,
  asHeader,
  extra,
}: NavigationButtonsProps) {
  const navigation = useNavigation<NavigationProp>();
  // landscape: a slimmer bar leaves more of the short screen for the page itself
  // (Urdu keeps the full height: its Nastaliq captions need it)
  const land = useIsLandscape();
  const slim = land && !urdu;

  const handleBack = useCallback(() => {
    lightImpact();
    const go = () => navigation.goBack();
    if (confirmLeave) confirmLeave(go);
    else go();
  }, [navigation, confirmLeave]);

  // Home always returns to the class selector (the app's first screen) with a fresh history,
  // so Back from there cannot reopen an old chapter or quiz.
  const handleHome = useCallback(() => {
    lightImpact();
    const go = () =>
      navigation.reset({
        index: 0,
        routes: [{ name: "ClassSelector" }],
      });
    if (confirmLeave) confirmLeave(go);
    else go();
  }, [navigation, confirmLeave]);

  return (
    <View style={[styles.container, land && styles.containerLand]}>
      <Pressable
        testID="button-back"
        style={({ pressed }) => [
          styles.buttonContainer,
          slim && styles.buttonLand,
          pressed && styles.cardPressed,
        ]}
        onPress={handleBack}
      >
        <LinearGradient
          colors={[JiguuColors.surfaceLight, JiguuColors.surface] as any}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.gradient}
        >
          <View style={[styles.borderInner, urdu && styles.urduInner]}>
            <View style={styles.arrowIcon}>
              <View style={styles.arrowLine} />
              <View style={styles.arrowHead} />
            </View>
            <ThemedText
              style={[styles.text, urdu && styles.urduText]}
              numberOfLines={1}
              maxFontSizeMultiplier={urdu ? 1 : 1.15}
            >
              {urdu ? "واپس" : "Back"}
            </ThemedText>
          </View>
        </LinearGradient>
      </Pressable>

      {asHeader && !title ? (
        <View style={[styles.headerTitleContainer, styles.logoCenter]} pointerEvents="none">
          <JiguuLogo size="small" />
        </View>
      ) : null}

      {title && (
        <View style={[styles.headerTitleContainer, slim && styles.titleLand, urdu && styles.urduTitleContainer]} pointerEvents="none">
          <ThemedText
            style={[
              styles.headerTitle,
              urdu && styles.urduTitle,
              titleColor ? { color: titleColor } : null,
            ]}
            numberOfLines={1}
            ellipsizeMode="tail"
            adjustsFontSizeToFit={!urdu}
            minimumFontScale={0.78}
            maxFontSizeMultiplier={1.15}
          >
            {title}
          </ThemedText>
        </View>
      )}

      <View style={styles.rightGroup}>
      {extra}
      {!hideHomeButton && (
        <Pressable
          testID="button-home"
          style={({ pressed }) => [
            styles.buttonContainer,
            slim && styles.buttonLand,
            pressed && styles.cardPressed,
          ]}
          onPress={handleHome}
        >
          <LinearGradient
            colors={[JiguuColors.surfaceLight, JiguuColors.surface] as any}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.gradient}
          >
            <View style={[styles.borderInner, urdu && styles.urduInner]}>
              <Feather name="home" size={16} color={JiguuColors.textPrimary} />
              <ThemedText
                style={[styles.text, urdu && styles.urduText]}
                numberOfLines={1}
                maxFontSizeMultiplier={urdu ? 1 : 1.15}
              >
                {urdu ? "ہوم" : "Home"}
              </ThemedText>
            </View>
          </LinearGradient>
        </Pressable>
      )}
      </View>
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: Spacing.lg,
    marginTop: Spacing.md,
    marginBottom: Spacing.sm,
  },
  rightGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.sm,
  },
  logoCenter: {
    top: 0,
    bottom: 0,
  },
  containerLand: {
    marginTop: Spacing.xs,
    marginBottom: Spacing.xs,
  },
  buttonLand: {
    height: 36,
  },
  titleLand: {
    top: 4,
  },
  // Back and Home share one fixed size (never shrink, so "Home" can't be cut to "Ho"); content centred
  buttonContainer: {
    width: 116,
    height: 46,
    flexShrink: 0,
    borderRadius: BorderRadius.xl,
    overflow: "hidden",
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  gradient: {
    flex: 1,
    padding: 1.5, // Outer spacing for border feel
  },
  borderInner: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 0,
    paddingHorizontal: Spacing.sm,
    borderRadius: BorderRadius.xl - 1.5,
    borderWidth: 1.2,
    borderColor: "rgba(255,255,255,0.2)",
    backgroundColor: "transparent",
  },
  cardPressed: {
    opacity: 0.9,
    transform: [{ scale: 0.96 }],
  },
  arrowIcon: {
    width: 16,
    height: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  arrowLine: {
    position: "absolute",
    width: 12,
    height: 2,
    backgroundColor: JiguuColors.textPrimary,
    borderRadius: 1,
  },
  arrowHead: {
    position: "absolute",
    left: 0,
    width: 8,
    height: 8,
    borderLeftWidth: 2,
    borderBottomWidth: 2,
    borderColor: JiguuColors.textPrimary,
    transform: [{ rotate: "45deg" }],
  },
  text: {
    color: JiguuColors.textPrimary,
    fontSize: 16,
    marginLeft: Spacing.sm,
    fontFamily: "NotoSans_400Regular",
  },
  headerTitleContainer: {
    position: "absolute",
    left: 0,
    right: 0,
    top: Spacing.sm + 4,
    alignItems: "center",
    justifyContent: "center",
  },
  // Urdu captions: Nastaliq with room inside the label for its tall strokes; less button padding keeps the
  // header the same height as on other subjects
  urduInner: { paddingVertical: 0 },
  // Urdu captions ("واپس" / "ہوم"): fixed, roomy width + one line, because Android measures Nastaliq a little
  // narrower than it draws and would wrap the last letter away ("ہو"); no font scaling, so the 39px text box
  // always fits the fixed 46px button (overflow hidden).
  urduText: {
    fontFamily: URDU_FONT,
    writingDirection: "rtl",
    textAlign: "center",
    width: 56,
    ...urduTextBox(16, 32, 1.1, 0.65),
  },
  urduTitleContainer: { top: 1 },
  urduTitle: { fontFamily: URDU_FONT_BOLD, writingDirection: "rtl", ...urduTextBox(18, 36, 1.1, 0.45) },
  headerTitle: {
    textAlign: "center",
    color: JiguuColors.textPrimary,
    fontSize: 18,
    fontFamily: "NotoSans_400Regular",
    paddingHorizontal: 75,
  },
});
