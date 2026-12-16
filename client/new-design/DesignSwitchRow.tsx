/**
 * NEW DESIGN trial: the "Try new design" row shown on the About page (dark, like that page).
 * In the new design the same row switches back to the old capsule design.
 */
import React from "react";
import { StyleSheet, View } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Feather from "@expo/vector-icons/Feather";

import { ACCENT } from "@/new-design/theme";
import { useStore, designStore, setDesignMode } from "@/new-design/prefs";
import { Pressy, T } from "@/new-design/ui";

export function DesignSwitchRow() {
  const isNew = useStore(designStore) === "new";
  return (
    <Pressy
      onPress={() => setDesignMode(isNew ? "old" : "new")}
      scaleTo={0.97}
      style={styles.wrap}
      accessibilityRole="button"
      testID="button-design-switch"
    >
      <LinearGradient
        colors={ACCENT}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.row}
      >
        <View style={styles.icon}>
          <Feather name="layout" size={18} color="#FFFFFF" />
        </View>
        <View style={{ flex: 1 }}>
          <T weight="bold" size={15.5} color="#FFFFFF">
            {isNew ? "Back to old design" : "Try new design"}
          </T>
          <T size={12} color="rgba(255,255,255,0.88)">
            {isNew
              ? "Capsule buttons, as before"
              : "Tiles, side menu and a Home button (trial)"}
          </T>
        </View>
        <Feather name="chevron-right" size={18} color="#FFFFFF" />
      </LinearGradient>
    </Pressy>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: 18 },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  icon: {
    width: 34,
    height: 34,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.85)",
    alignItems: "center",
    justifyContent: "center",
  },
});
