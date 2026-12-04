/**
 * Small animations for the quiz result card (React Native Animated + the phone's emoji font only —
 * offline, no library): the card pops in, the percentage counts up, stars appear one by one, the
 * badge pulses, and on 100% emoji confetti rains down in two waves.
 */
import React, { memo, useEffect, useRef, useState } from "react";
import {
  Animated,
  Easing,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from "react-native";

/** Card pops in: a little smaller → full size, fading in */
export const PopIn = memo(function PopIn({
  children,
  style,
}: {
  children: React.ReactNode;
  style?: any;
}) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.spring(v, {
      toValue: 1,
      friction: 6,
      tension: 70,
      useNativeDriver: true,
    }).start();
  }, [v]);
  return (
    <Animated.View
      style={[
        style,
        {
          opacity: v.interpolate({
            inputRange: [0, 0.4, 1],
            outputRange: [0, 1, 1],
          }),
          transform: [
            {
              scale: v.interpolate({
                inputRange: [0, 1],
                outputRange: [0.82, 1],
              }),
            },
          ],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
});

/** Counts 0 → value (about a second) and shows it through `format` */
export const CountUp = memo(function CountUp({
  value,
  format,
  style,
  delay = 250,
}: {
  value: number;
  format: (n: number) => string;
  style?: any;
  delay?: number;
}) {
  const [shown, setShown] = useState(0);
  useEffect(() => {
    const v = new Animated.Value(0);
    const id = v.addListener(({ value: x }) => setShown(Math.round(x)));
    const a = Animated.timing(v, {
      toValue: value,
      duration: 700 + value * 4,
      delay,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    });
    a.start();
    return () => {
      a.stop();
      v.removeListener(id);
    };
  }, [value, delay]);
  return <Text style={style}>{format(shown)}</Text>;
});

/** `count` of 5 stars lit, popping in one after another */
export const StarRow = memo(function StarRow({
  count,
  color,
}: {
  count: number;
  color: string;
}) {
  const vals = useRef([0, 1, 2, 3, 4].map(() => new Animated.Value(0))).current;
  useEffect(() => {
    const a = Animated.stagger(
      140,
      vals.map((v) =>
        Animated.spring(v, {
          toValue: 1,
          friction: 4,
          tension: 90,
          useNativeDriver: true,
        }),
      ),
    );
    const t = setTimeout(() => a.start(), 350);
    return () => {
      clearTimeout(t);
      a.stop();
    };
  }, [vals]);
  return (
    <View style={styles.stars}>
      {vals.map((v, i) => (
        <Animated.Text
          key={i}
          style={[
            styles.star,
            { color: i < count ? color : "rgba(255,255,255,0.18)" },
            i < count && { textShadowColor: color, textShadowRadius: 8 },
            {
              opacity: v,
              transform: [
                {
                  scale: v.interpolate({
                    inputRange: [0, 1],
                    outputRange: [0.3, 1],
                  }),
                },
              ],
            },
          ]}
        >
          ★
        </Animated.Text>
      ))}
    </View>
  );
});

/** Gentle never-ending pulse (strong = the 100% crown) */
export const Pulse = memo(function Pulse({
  children,
  strong,
  style,
}: {
  children: React.ReactNode;
  strong?: boolean;
  style?: any;
}) {
  const v = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    const a = Animated.loop(
      Animated.sequence([
        Animated.timing(v, {
          toValue: 1,
          duration: strong ? 650 : 1100,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
        Animated.timing(v, {
          toValue: 0,
          duration: strong ? 650 : 1100,
          easing: Easing.inOut(Easing.quad),
          useNativeDriver: true,
        }),
      ]),
    );
    a.start();
    return () => a.stop();
  }, [v, strong]);
  return (
    <Animated.View
      style={[
        style,
        {
          transform: [
            {
              scale: v.interpolate({
                inputRange: [0, 1],
                outputRange: [1, strong ? 1.12 : 1.05],
              }),
            },
          ],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
});

const CONFETTI_PIECES = ["🎉", "🎊", "✨", "⭐", "🎈", "🥳", "🏆", "👑"];
/** Emoji confetti falling over the card (100%): two waves, ~5 s */
export const ConfettiRain = memo(function ConfettiRain() {
  const { width, height } = useWindowDimensions();
  const pieces = useRef(
    Array.from({ length: 48 }, (_, i) => ({
      emoji: CONFETTI_PIECES[i % CONFETTI_PIECES.length],
      x: Math.random() * Math.max(width - 30, 1),
      size: 18 + Math.random() * 16,
      delay: (i < 24 ? 0 : 1600) + Math.random() * 900,
      duration: 2400 + Math.random() * 1500,
      turns: (Math.random() < 0.5 ? -1 : 1) * (0.5 + Math.random()),
      sway: (Math.random() < 0.5 ? -1 : 1) * (10 + Math.random() * 25),
      fall: new Animated.Value(0),
    })),
  ).current;

  useEffect(() => {
    const anims = pieces.map((p) =>
      Animated.timing(p.fall, {
        toValue: 1,
        duration: p.duration,
        delay: p.delay,
        easing: Easing.in(Easing.quad),
        useNativeDriver: true,
      }),
    );
    Animated.parallel(anims).start();
    return () => anims.forEach((a) => a.stop());
  }, [pieces]);

  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      {pieces.map((p, i) => (
        <Animated.Text
          key={i}
          style={{
            position: "absolute",
            left: p.x,
            top: -40,
            fontSize: p.size,
            opacity: p.fall.interpolate({
              inputRange: [0, 0.85, 1],
              outputRange: [1, 1, 0],
            }),
            transform: [
              {
                translateY: p.fall.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, height + 60],
                }),
              },
              {
                translateX: p.fall.interpolate({
                  inputRange: [0, 0.5, 1],
                  outputRange: [0, p.sway, 0],
                }),
              },
              {
                rotate: p.fall.interpolate({
                  inputRange: [0, 1],
                  outputRange: ["0deg", `${Math.round(p.turns * 360)}deg`],
                }),
              },
            ],
          }}
        >
          {p.emoji}
        </Animated.Text>
      ))}
    </View>
  );
});

const styles = StyleSheet.create({
  stars: { flexDirection: "row", gap: 6, marginBottom: 6 },
  star: { fontSize: 26, lineHeight: 32 },
});
