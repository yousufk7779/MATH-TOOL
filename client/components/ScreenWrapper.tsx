import React, { ReactNode, memo, useContext } from "react";
import { StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { StaticHeader } from "@/components/StaticHeader";
import { NavigationButtons } from "@/components/NavigationButtons";
import { CreatorCredit } from "@/components/CreatorCredit";
import { FontSizeButton } from "@/components/FontSizeButton";
import { JiguuColors } from "@/constants/theme";
import { useIsLandscape } from "@/hooks/useIsLandscape";
import { NewFrameContext } from "@/new-design/frameContext"; // NEW DESIGN trial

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
  /** Reading and answering pages: in landscape the About/Share footer steps aside, so the short screen
   *  is left for the page itself (it shows again in portrait) */
  focusLandscape?: boolean;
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
  focusLandscape,
}: ScreenWrapperProps) {
  // Edge-to-edge: top/bottom insets are applied by StaticHeader and
  // CreatorCredit; left/right insets keep content clear of a display
  // cutout or the navigation bar in landscape (0 in portrait).
  const insets = useSafeAreaInsets();
  const hideCredit = useIsLandscape() && !!focusLandscape;
  // landscape reading pages: the logo header and the Back/Home bar become one slim bar
  const oneBar = hideCredit && showBackButton;
  // NEW DESIGN trial: inside the new design's navigator the screen gets the new frame instead
  const NewFrame = useContext(NewFrameContext);
  if (NewFrame) {
    const frame = { showBackButton, title, titleColor, confirmLeave, urdu };
    return (
      <NewFrame
        {...frame}
        search={search}
        fontSize={fontSize}
        focusLandscape={focusLandscape}
      >
        {children}
      </NewFrame>
    );
  }
  return (
    <View
      style={[
        styles.container,
        { paddingLeft: insets.left, paddingRight: insets.right },
      ]}
    >
      {oneBar ? (
        <View style={[styles.oneBar, { paddingTop: insets.top }]}>
          <NavigationButtons
            title={title}
            titleColor={titleColor}
            hideHomeButton={hideHomeButton}
            homeRoute={homeRoute}
            confirmLeave={confirmLeave}
            urdu={urdu}
            asHeader
            extra={fontSize ? <FontSizeButton small style={styles.aaButton} /> : null}
          />
        </View>
      ) : (
        <StaticHeader search={search} fontSize={fontSize} />
      )}
      {showBackButton && !oneBar ? (
        <NavigationButtons
          title={title}
          titleColor={titleColor}
          hideHomeButton={hideHomeButton}
          homeRoute={homeRoute}
          confirmLeave={confirmLeave}
          urdu={urdu}
        />
      ) : null}
      <View style={[styles.content, hideCredit && { paddingBottom: insets.bottom }]}>
        {children}
      </View>
      {hideCredit ? null : <CreatorCredit />}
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
  oneBar: {
    borderBottomWidth: 1,
    borderBottomColor: JiguuColors.border,
    marginBottom: 4,
  },
  aaButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0, 198, 255, 0.12)",
    borderWidth: 1,
    borderColor: "rgba(0, 198, 255, 0.45)",
  },
});
