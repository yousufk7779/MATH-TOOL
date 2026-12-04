import React, { memo } from "react";
import { StyleSheet, View, Pressable, useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRoute, useNavigation } from "@react-navigation/native";
import Feather from "@expo/vector-icons/Feather";

import { JiguuLogo } from "@/components/JiguuLogo";
import { FontSizeButton } from "@/components/FontSizeButton";
import { Spacing, JiguuColors } from "@/constants/theme";

/** search: show the 🔍 button ("All", or a class to start Search with that class chosen) */
export const StaticHeader = memo(function StaticHeader({
  search,
  fontSize,
}: {
  search?: string;
  /** chapter pages: show the "Aa" font-size button in the same spot */
  fontSize?: boolean;
}) {
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const route = useRoute();
  const isLandscape = width > height;

  return (
    <View
      style={[
        styles.container,
        {
          paddingTop: isLandscape
            ? Math.max(insets.top, 2)
            : insets.top + Spacing.sm,
          paddingBottom: isLandscape ? 2 : 0,
          height: isLandscape ? Math.max(insets.top, 2) + 54 : insets.top + 105,
          justifyContent: isLandscape ? "center" : "flex-end",
          alignItems: "center",
        },
      ]}
    >
      <View
        style={[
          styles.logoContainer,
          isLandscape && styles.logoContainerLandscape,
        ]}
      >
        <JiguuLogo size={isLandscape ? "small" : "large"} showSubtitle={true} />
      </View>
      {search ? (
        <Pressable
          onPress={() =>
            navigation.navigate(
              "Search",
              search === "All" ? undefined : { className: search },
            )
          }
          hitSlop={8}
          accessibilityRole="button"
          accessibilityLabel="Search"
          style={({ pressed }) => [
            styles.search,
            isLandscape ? styles.searchLandscape : { bottom: 30 },
            pressed && { transform: [{ scale: 0.92 }] },
          ]}
        >
          <Feather name="search" size={isLandscape ? 17 : 19} color="#FFFFFF" />
        </Pressable>
      ) : fontSize ? (
        <FontSizeButton
          small={isLandscape}
          style={[styles.search, isLandscape ? styles.searchLandscape : { bottom: 30 }]}
        />
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    backgroundColor: JiguuColors.background,
    paddingHorizontal: Spacing.lg,
    alignItems: "center",
    borderBottomWidth: 1,
    borderBottomColor: JiguuColors.border,
    zIndex: 100,
  },
  logoContainer: {
    height: 90,
    justifyContent: "flex-end",
    alignItems: "center",
    paddingBottom: 2,
  },
  search: {
    position: "absolute",
    right: Spacing.lg,
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "rgba(0, 198, 255, 0.12)",
    borderWidth: 1,
    borderColor: "rgba(0, 198, 255, 0.45)",
  },
  searchLandscape: {
    width: 34,
    height: 34,
    borderRadius: 17,
    bottom: 10,
  },
  logoContainerLandscape: {
    height: 48,
    justifyContent: "center",
    paddingBottom: 0,
  },
});
