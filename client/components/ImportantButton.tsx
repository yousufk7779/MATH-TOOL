import React, { memo, useCallback, useState } from "react";
import { Pressable, StyleSheet } from "react-native";
import { useNavigation, useFocusEffect } from "@react-navigation/native";

import { ThemedText } from "@/components/ThemedText";
import { Spacing, BorderRadius } from "@/constants/theme";
import { getBookmarks } from "@/utils/bookmarks";
import { lightImpact } from "@/utils/haptics";

/** Slim gold button on a class screen: opens ⭐ My Important, with how many are saved */
export const ImportantButton = memo(function ImportantButton({ className }: { className: string }) {
  const navigation = useNavigation<any>();
  const [count, setCount] = useState(0);

  useFocusEffect(
    useCallback(() => {
      let alive = true;
      getBookmarks(className).then((b) => alive && setCount(b.length));
      return () => {
        alive = false;
      };
    }, [className]),
  );

  return (
    <Pressable
      onPress={() => {
        lightImpact();
        navigation.navigate("Bookmarks", { className });
      }}
      style={({ pressed }) => [styles.button, pressed && { transform: [{ scale: 0.97 }], opacity: 0.9 }]}
      accessibilityRole="button"
      accessibilityLabel={`My Important, ${count} saved`}
    >
      <ThemedText style={styles.text} maxFontSizeMultiplier={1.15}>
        {count > 0 ? `⭐ My Important · ${count}` : "⭐ My Important"}
      </ThemedText>
    </Pressable>
  );
});

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.xl,
    borderWidth: 1.5,
    borderColor: "#FFC107",
    backgroundColor: "rgba(255, 193, 7, 0.10)",
  },
  text: {
    fontFamily: "NotoSans_700Bold",
    fontSize: 16,
    lineHeight: 22,
    color: "#FFD54F",
    letterSpacing: 0.3,
  },
});
