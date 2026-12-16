/**
 * NEW DESIGN preference rows, shared by the side menu and the Profile screen. Each row drives an
 * EXISTING app setting (font size, quiz voice) or a new-design setting (theme, design).
 */
import React, { ReactNode } from "react";
import { StyleSheet, Switch, View } from "react-native";
import Feather from "@expo/vector-icons/Feather";

import { FONT_LEVELS, stepFontSize, useFontSize } from "@/utils/font-size";
import { setQuizVoice, useQuizVoice } from "@/utils/quiz-voice";
import { lightImpact } from "@/utils/haptics";
import { ACCENT, Palette, withAlpha } from "@/new-design/theme";
import {
  useStore,
  designStore,
  setDesignMode,
  themeStore,
} from "@/new-design/prefs";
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
      trackColor={{ true: ACCENT[1], false: p.line }}
      thumbColor="#FFFFFF"
    />
  );
}

function FontStepper({ p }: { p: Palette }) {
  const level = useFontSize();
  const min = level <= FONT_LEVELS[0];
  const max = level >= FONT_LEVELS[FONT_LEVELS.length - 1];
  const btn = (txt: string, dir: -1 | 1, off: boolean) => (
    <Pressy
      onPress={() => !off && stepFontSize(dir)}
      hitSlop={6}
      accessibilityLabel={dir < 0 ? "Smaller text" : "Bigger text"}
      style={[
        styles.step,
        {
          borderColor: p.line,
          backgroundColor: p.surface2,
          opacity: off ? 0.4 : 1,
        },
      ]}
    >
      <T weight="bold" size={dir < 0 ? 13 : 16} color={p.text}>
        {txt}
      </T>
    </Pressy>
  );
  return (
    <View style={styles.stepper}>
      {btn("A-", -1, min)}
      <T weight="semi" size={12.5} color={p.text2} style={styles.pct}>
        {Math.round(level * 100)}%
      </T>
      {btn("A+", 1, max)}
    </View>
  );
}

/** Light theme · Font size · Quiz voice · Design (New) */
export function PreferenceRows() {
  const p = usePalette();
  const voice = useQuizVoice();
  const design = useStore(designStore);
  return (
    <>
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
      <Row
        icon="type"
        colour="#00B8D4"
        label="Font size"
        sub="Chapter pages"
        right={<FontStepper p={p} />}
      />
      <Row
        icon={voice ? "volume-2" : "volume-x"}
        colour="#2ED19A"
        label="Quiz voice"
        sub="Reads quiz questions · not Maths"
        right={<Toggle p={p} value={voice} onChange={setQuizVoice} />}
      />
      <Row
        icon="layout"
        colour="#9B6BFF"
        label="New design"
        sub="Off = the old capsule design"
        right={
          <Toggle
            p={p}
            value={design === "new"}
            onChange={(v) => setDesignMode(v ? "new" : "old")}
          />
        }
      />
    </>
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
  stepper: { flexDirection: "row", alignItems: "center", gap: 6 },
  step: {
    width: 36,
    height: 32,
    borderRadius: 10,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  pct: { minWidth: 38, textAlign: "center" },
});
