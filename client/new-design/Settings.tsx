/**
 * NEW DESIGN settings rows, shared by the side menu and the Profile screen. Quiz voice and font size
 * are not here (each quiz question has its own speaker button, chapter pages have "Aa"); the Old/New
 * design switch is on the About page only (trial).
 */
import React, { ReactNode } from "react";
import { ActivityIndicator, StyleSheet, Switch, View } from "react-native";
import Feather from "@expo/vector-icons/Feather";

import { lightImpact } from "@/utils/haptics";
import { PINK, Palette, withAlpha } from "@/new-design/theme";
import { themeStore } from "@/new-design/prefs";
import { Pressy, T, usePalette } from "@/new-design/ui";

export function Row({
  icon,
  colour,
  label,
  sub,
  right,
  onPress,
  left,
  tall = false,
  busy = false,
}: {
  icon?: keyof typeof Feather.glyphMap;
  colour: string;
  label: string;
  sub?: string;
  right?: ReactNode;
  onPress?: () => void;
  /** in place of the icon box (e.g. a photo) */
  left?: ReactNode;
  /** side menu: a little taller, bigger icon box */
  tall?: boolean;
  /** waiting (e.g. checking the internet): a small spinner in place of the arrow */
  busy?: boolean;
}) {
  const p = usePalette();
  const body = (
    <>
      {left ?? (
        <View
          style={[
            styles.ic,
            tall && styles.icTall,
            {
              backgroundColor: withAlpha(
                colour,
                p.mode === "dark" ? 0.18 : 0.13,
              ),
            },
          ]}
        >
          {icon ? <Feather name={icon} size={17} color={colour} /> : null}
        </View>
      )}
      <View style={{ flex: 1 }}>
        <T
          weight="semi"
          size={15}
          color={p.text}
          numberOfLines={2}
          adjustsFontSizeToFit
          minimumFontScale={0.8}
          maxFontSizeMultiplier={1}
        >
          {label}
        </T>
        {sub ? (
          <T
            size={12}
            color={p.text3}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.75}
            maxFontSizeMultiplier={1}
          >
            {sub}
          </T>
        ) : null}
      </View>
      {busy ? (
        <ActivityIndicator size="small" color={colour} />
      ) : (
        (right ??
        (onPress ? (
          <Feather name="chevron-right" size={16} color={p.text3} />
        ) : null))
      )}
    </>
  );
  return onPress ? (
    <Pressy
      onPress={onPress}
      scaleTo={0.98}
      style={[styles.row, tall && styles.rowTall]}
    >
      {body}
    </Pressy>
  ) : (
    <View style={[styles.row, tall && styles.rowTall]}>{body}</View>
  );
}

function Toggle({
  value,
  onChange,
  p,
}: {
  value: boolean;
  onChange: (v: boolean) => void;
  p: Palette;
}) {
  return (
    <Switch
      value={value}
      onValueChange={(v) => {
        lightImpact();
        onChange(v);
      }}
      trackColor={{ true: PINK, false: p.line }}
      thumbColor="#FFFFFF"
    />
  );
}

/** Dark theme on / off (light is the default) */
export function ThemeRow({ tall = false }: { tall?: boolean }) {
  const p = usePalette();
  return (
    <Row
      tall={tall}
      icon="moon"
      colour="#5B92FF"
      label="Dark theme"
      right={
        <Toggle
          p={p}
          value={p.mode === "dark"}
          onChange={(v) => themeStore.set(v ? "dark" : "light")}
        />
      }
    />
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 10,
    minHeight: 54,
  },
  rowTall: { minHeight: 54, paddingVertical: 6, gap: 14 },
  icTall: { width: 40, height: 40, borderRadius: 12 },
  ic: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
});
