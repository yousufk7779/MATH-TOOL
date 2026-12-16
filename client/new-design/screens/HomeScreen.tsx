/**
 * NEW DESIGN Home = the class choosing screen: Daily Challenge tile, then the six classes.
 */
import React, { useState } from "react";
import { View } from "react-native";
import { useNavigation } from "@react-navigation/native";

import { followClass } from "@/utils/daily-challenge";
import { CLASS_TILES } from "@/new-design/theme";
import { lastClassStore } from "@/new-design/prefs";
import { CLASS_ROUTE } from "@/new-design/nav";
import { DailyTile } from "@/new-design/DailyTile";
import { TileGrid } from "@/new-design/Tile";
import { TileScreen, useContentWidth } from "@/new-design/screens/TileScreen";

export default function NewHomeScreen() {
  const navigation = useNavigation<any>();
  const width = useContentWidth(14);
  const [dailyH, setDailyH] = useState(0);

  const items = CLASS_TILES.map((c) => ({
    key: c.cls,
    label: c.label,
    colors: c.colors,
    testID: `button-class-${c.cls.replace("Class ", "")}`,
    onPress: () => {
      // the Daily Challenge card follows the class the student opens (as in the old design)
      followClass(c.cls);
      lastClassStore.set(c.cls);
      navigation.navigate(CLASS_ROUTE[c.cls]);
    },
  }));

  return (
    <TileScreen label="Home">
      <View style={{ width, gap: 16 }}>
        <View onLayout={(e) => setDailyH(e.nativeEvent.layout.height)}>
          <DailyTile
            onStart={(cls) =>
              navigation.navigate("Quiz", { daily: true, className: cls })
            }
          />
        </View>
        <TileGrid
          items={items}
          width={width}
          centerLabel
          labelSize={20}
          minHeight={74}
          fill={dailyH > 0}
          reserve={dailyH + 16}
        />
      </View>
    </TileScreen>
  );
}
