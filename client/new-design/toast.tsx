/**
 * NEW DESIGN toast: one short message ("Profile saved successfully") in a small pink bubble just
 * above the footer. It fades in, stays about 2 s and fades out; it never blocks a tap.
 */
import React, { useEffect, useState, useSyncExternalStore } from "react";
import { StyleSheet, View } from "react-native";
import Animated, { FadeIn, FadeOut } from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { ACCENT } from "@/new-design/theme";
import { T } from "@/new-design/ui";

let current: { text: string; n: number } | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

/** shows a short message for about 2 seconds */
export function showToast(text: string) {
  current = { text, n: (current?.n ?? 0) + 1 };
  emit();
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
};

export function ToastHost() {
  const msg = useSyncExternalStore(subscribe, () => current);
  const insets = useSafeAreaInsets();
  const [hidden, setHidden] = useState<number | null>(null);
  useEffect(() => {
    if (!msg) return;
    const t = setTimeout(() => setHidden(msg.n), 2000);
    return () => clearTimeout(t);
  }, [msg]);
  if (!msg || hidden === msg.n) return null;
  return (
    <View
      pointerEvents="none"
      style={[styles.wrap, { bottom: insets.bottom + 96 }]}
    >
      <Animated.View
        key={msg.n}
        entering={FadeIn.duration(180)}
        exiting={FadeOut.duration(220)}
        style={styles.bubble}
      >
        <T
          weight="semi"
          size={13.5}
          color="#FFFFFF"
          maxFontSizeMultiplier={1.1}
        >
          {msg.text}
        </T>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { position: "absolute", left: 0, right: 0, alignItems: "center" },
  bubble: {
    backgroundColor: ACCENT[1],
    borderRadius: 16,
    paddingVertical: 9,
    paddingHorizontal: 16,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 8,
  },
});
