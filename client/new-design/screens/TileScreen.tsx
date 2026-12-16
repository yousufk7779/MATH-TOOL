/**
 * NEW DESIGN layout for tile screens: the frame (themed) and a scroll area whose content sits in the
 * true centre (vertically and horizontally) between the header and the footer when it is short.
 */
import React, { ReactNode } from "react";
import {
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useIsLandscape } from "@/hooks/useIsLandscape";
import { Frame } from "@/new-design/Frame";

/** width the tile group may use on this screen */
export function useContentWidth(pad = 16): number {
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const land = useIsLandscape();
  return Math.min(
    width - insets.left - insets.right - pad * 2,
    land ? 860 : 560,
  );
}

export function TileScreen({
  title,
  titleColor,
  urdu,
  children,
}: {
  title?: string;
  titleColor?: string;
  urdu?: boolean;
  children: ReactNode;
}) {
  return (
    <Frame themed title={title} titleColor={titleColor} urdu={urdu}>
      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View>{children}</View>
      </ScrollView>
    </Frame>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  content: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 18,
  },
});
