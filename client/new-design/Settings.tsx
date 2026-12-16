/**
 * NEW DESIGN settings rows, shared by the side menu and the Profile screen. Quiz voice and font size
 * are not here (each quiz question has its own speaker button, chapter pages have "Aa"); the Old/New
 * design switch is on the About page only (trial).
 */
import React, { ReactNode } from "react";
import { StyleSheet, Switch, View } from "react-native";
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
}: {
  icon?: keyof typeof Feather.glyphMap;
  colour: string;
  label: string;
  sub?: string;
  right?: ReactNode;
  onPress?: () => void;
  /** in place of the icon box (e.g. a photo) */
  left?: ReactNode;
}) {
  const p = usePalette();
  const body = (
    <>
      {left ?? (
        <View
          style={[
            styles.ic,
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
        <T weight="semi" size={15} color={p.text} numberOfLines={1}>
          {label}
        </T>
        {sub ? (
          <T size={12} color={p.text3} numberOfLines={1}>
            {sub}
          </T>
        ) : null}
      </View>
      {right ??
        (onPress ? (
          <Feather name="chevron-right" size={16} color={p.text3} />
        ) : null)}
    </>
  );
  return onPress ? (
    <Pressy onPress={onPress} scaleTo={0.98} style={styles.row}>
      {body}
    </Pressy>
  ) : (
    <View style={styles.row}>{body}</View>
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

/** Light theme on / off (dark is the default) */
export function ThemeRow() {
  const p = usePalette();
  return (
    <Row
      icon="sun"
      colour="#FFB300"
      label="Light theme"
      right={
        <Toggle
          p={p}
          value={p.mode === "light"}
          onChange={(v) => themeStore.set(v ? "light" : "dark")}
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
  ic: {
    width: 34,
    height: 34,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
});
