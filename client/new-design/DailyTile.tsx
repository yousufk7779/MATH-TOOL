/**
 * NEW DESIGN Daily Challenge: the existing Daily Challenge (same streak, same class choice, same
 * questions, utils/daily-challenge.ts) drawn as one full-width tile in its original "fire" colours.
 */
import React, { useCallback, useState } from "react";
import { StyleSheet, View, useWindowDimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import Feather from "@expo/vector-icons/Feather";
import { useFocusEffect } from "@react-navigation/native";
import Animated, { FadeInDown } from "react-native-reanimated";

import {
  DAILY_CLASSES,
  DailyStatus,
  getDailyStatus,
  setDailyClass,
} from "@/utils/daily-challenge";
import { CLASS_TILES, FIRE, Radius } from "@/new-design/theme";
import { Popup, Pressy, T } from "@/new-design/ui";

const colourOf = (choice: string) =>
  CLASS_TILES.find((c) => choice.startsWith(c.cls + " ") || choice === c.cls)
    ?.colors ?? FIRE;

export function DailyTile({ onStart }: { onStart: (cls: string) => void }) {
  const [status, setStatus] = useState<DailyStatus | null>(null);
  const [picker, setPicker] = useState(false);

  // refresh whenever Home comes back (after finishing a challenge)
  useFocusEffect(
    useCallback(() => {
      let alive = true;
      getDailyStatus().then((s) => alive && setStatus(s));
      return () => {
        alive = false;
      };
    }, []),
  );

  const open = () => {
    if (!status?.cls) setPicker(true);
    else onStart(status.cls);
  };
  const choose = async (cls: string) => {
    const s = await setDailyClass(cls);
    setStatus(s);
    setPicker(false);
    onStart(cls);
  };

  const streak = status?.streak ?? 0;
  // narrow phone (large display size): a little smaller title
  const narrow = useWindowDimensions().width < 340;
  const done = !!status?.doneToday;
  const subtitle = !status?.cls
    ? "10 quick questions every day"
    : done
      ? `Done today · ${status.todayScore ?? 0}/10`
      : `10 questions · ${status.cls}`;

  return (
    <>
      <Animated.View entering={FadeInDown.duration(360)}>
        <Pressy
          onPress={open}
          scaleTo={0.97}
          style={styles.tile}
          accessibilityRole="button"
          accessibilityLabel={`Daily Challenge. ${subtitle}. Streak ${streak} ${streak === 1 ? "day" : "days"}.`}
        >
          <LinearGradient
            colors={FIRE as any}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.flame}>
            <T style={styles.flameEmoji} maxFontSizeMultiplier={1}>
              🔥
            </T>
            <T
              weight="bold"
              size={15}
              color="#FFFFFF"
              style={styles.flameNum}
              maxFontSizeMultiplier={1}
            >
              {streak}
            </T>
          </View>
          <View style={{ flex: 1 }}>
            <T
              weight="bold"
              size={narrow ? 15 : 17}
              color="#FFFFFF"
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.7}
              maxFontSizeMultiplier={1}
            >
              Daily Challenge
            </T>
            <T
              size={12.5}
              color="rgba(255,255,255,0.92)"
              numberOfLines={narrow ? 2 : 1}
              adjustsFontSizeToFit
              minimumFontScale={0.7}
              maxFontSizeMultiplier={1}
            >
              {subtitle}
            </T>
          </View>
          {status?.cls ? (
            <Pressy
              onPress={() => setPicker(true)}
              hitSlop={8}
              style={styles.chip}
              accessibilityLabel="Change class"
            >
              <T
                weight="semi"
                size={12}
                color="#FFFFFF"
                maxFontSizeMultiplier={1}
              >
                {status.cls.replace("Class ", "").replace("Science", "Sci")}
              </T>
              <Feather name="chevron-down" size={12} color="#FFFFFF" />
            </Pressy>
          ) : null}
          {/* narrow phone: the whole tile is the button, so the play circle steps aside for the title */}
          {narrow ? null : (
            <View style={styles.go}>
              <Feather
                name={done ? "check" : "play"}
                size={16}
                color={done ? "#2E9E5B" : "#FF6D00"}
              />
            </View>
          )}
        </Pressy>
      </Animated.View>

      <Popup
        visible={picker}
        onClose={() => setPicker(false)}
        title="Choose your class"
        subtitle="Your daily questions come from this class or stream"
      >
        <View style={styles.grid}>
          {DAILY_CLASSES.map((c) => {
            const m = c.match(/^(Class \d+) (.+)$/);
            return (
              <Pressy key={c} onPress={() => choose(c)} style={styles.item}>
                <LinearGradient
                  colors={colourOf(c) as any}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={[styles.itemInner, status?.cls === c && styles.itemOn]}
                >
                  <T weight="bold" size={15} color="#FFFFFF">
                    {m ? m[1] : c}
                  </T>
                  {m ? (
                    <T weight="semi" size={12} color="rgba(255,255,255,0.92)">
                      {m[2]}
                    </T>
                  ) : null}
                </LinearGradient>
              </Pressy>
            );
          })}
        </View>
      </Popup>
    </>
  );
}

const styles = StyleSheet.create({
  tile: {
    height: 72,
    borderRadius: Radius.tile,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingHorizontal: 12,
    overflow: "hidden",
    shadowColor: "#FF1744",
    shadowOpacity: 0.4,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 6,
  },
  flame: {
    width: 44,
    height: 44,
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: "rgba(255,255,255,0.85)",
    alignItems: "center",
    justifyContent: "center",
  },
  flameEmoji: { fontSize: 14, lineHeight: 17 },
  flameNum: { lineHeight: 19 },
  chip: {
    flexDirection: "row",
    alignItems: "center",
    gap: 2,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.6)",
  },
  go: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#FFFFFF",
    alignItems: "center",
    justifyContent: "center",
  },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 10 },
  item: { width: "47%", flexGrow: 1 },
  itemInner: {
    borderRadius: 12,
    paddingVertical: 12,
    alignItems: "center",
    borderWidth: 2,
    borderColor: "transparent",
  },
  itemOn: { borderColor: "#FFFFFF" },
});
