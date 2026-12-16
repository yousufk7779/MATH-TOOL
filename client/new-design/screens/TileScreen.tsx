/**
 * NEW DESIGN layout for tile screens: the frame (themed) and a scroll area whose content sits in the
 * true centre (vertically and horizontally) between the header and the footer when it is short.
 * It also gives its tiles one height for the whole screen (TileGroup) and the room they may fill
 * (FillHeight).
 */
import React, { ReactNode, useState } from "react";
import {
  ScrollView,
  StyleSheet,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { useIsLandscape } from "@/hooks/useIsLandscape";
import { Frame } from "@/new-design/Frame";
import { FillHeight, TileGroup, useTileGroup } from "@/new-design/Tile";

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
  const [room, setRoom] = useState(0);
  return (
    <Frame themed label={label}>
      <ScrollView
        style={styles.flex}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        onLayout={(e) =>
          setRoom(Math.max(0, e.nativeEvent.layout.height - PAD_V * 2))
        }
      >
        <TileGroup.Provider value={group}>
          <FillHeight.Provider value={room}>
            <View>{children}</View>
          </FillHeight.Provider>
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
