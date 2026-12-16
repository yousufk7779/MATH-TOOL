/**
 * NEW DESIGN layout for tile screens: the frame (themed) and a scroll area whose content sits in the
 * true centre (vertically and horizontally) between the header and the footer when it is short.
 * It also gives its tiles one height for the whole screen (TileGroup).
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
import { TileGroup, useTileGroup } from "@/new-design/Tile";

const PAD_V = 18;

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
  label,
  children,
}: {
  /** the grey "where you are" line under the header */
  label: string;
  children: ReactNode;
}) {
  const group = useTileGroup();
  return (
    <Frame themed label={label}>
      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <TileGroup.Provider value={group}>
          <View>{children}</View>
        </TileGroup.Provider>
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
    paddingVertical: PAD_V,
  },
});
