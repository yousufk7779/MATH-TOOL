import React, { ReactNode, memo } from "react";
import { StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { StaticHeader } from "@/components/StaticHeader";
import { NavigationButtons } from "@/components/NavigationButtons";
import { CreatorCredit } from "@/components/CreatorCredit";
import { JiguuColors } from "@/constants/theme";

interface ScreenWrapperProps {
  children: ReactNode;
  showBackButton?: boolean;
  hideHomeButton?: boolean;
  title?: string;
  titleColor?: string;
  homeRoute?: any;
  /** Optional prompt before Back/Home leave the screen (see NavigationButtons). */
  confirmLeave?: (proceed: () => void) => void;
  /** Urdu subject screens: Urdu captions/title in the header. */
  urdu?: boolean;
  /** Show the 🔍 Search button in the header ("All", or the class to search in first) */
  search?: string;
  /** Chapter pages: show the "Aa" font-size button in the header */
  fontSize?: boolean;
}

export const ScreenWrapper = memo(function ScreenWrapper({
  children,
  showBackButton = false,
  hideHomeButton = false,
  title,
  titleColor,
  homeRoute,
  confirmLeave,
  urdu,
  search,
  fontSize,
}: ScreenWrapperProps) {
  // Edge-to-edge: top/bottom insets are applied by StaticHeader and
  // CreatorCredit; left/right insets keep content clear of a display
  // cutout or the navigation bar in landscape (0 in portrait).
  const insets = useSafeAreaInsets();
  return (
    <View
      style={[
        styles.container,
        { paddingLeft: insets.left, paddingRight: insets.right },
      ]}
    >
      <StaticHeader search={search} fontSize={fontSize} />
      {showBackButton ? (
        <NavigationButtons
          title={title}
          titleColor={titleColor}
          hideHomeButton={hideHomeButton}
          homeRoute={homeRoute}
          confirmLeave={confirmLeave}
          urdu={urdu}
        />
      ) : null}
      <View style={styles.content}>{children}</View>
      <CreatorCredit />
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: JiguuColors.background,
  },
  content: {
    flex: 1,
  },
});
