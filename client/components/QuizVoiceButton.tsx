/**
 * 🔊 Quiz voice ON/OFF button for the top bar of every quiz screen. Bright when ON, dim with a
 * slash when OFF. `onTurnOn` lets the screen read the current question straight away.
 */
import React, { memo } from "react";
import { Pressable, StyleSheet } from "react-native";
import Feather from "@expo/vector-icons/Feather";

import { lightImpact } from "@/utils/haptics";
import { setQuizVoice, useQuizVoice } from "@/utils/quiz-voice";
// NEW DESIGN trial: readable in its light theme
import { ndStyles, ndText } from "@/new-design/lightStyles";

export const VOICE_ON = "#00E5FF";

export const QuizVoiceButton = memo(function QuizVoiceButton({
  onTurnOn,
}: {
  onTurnOn?: () => void;
}) {
  const on = useQuizVoice();
  return (
    <Pressable
      onPress={() => {
        lightImpact();
        setQuizVoice(!on);
        if (!on && onTurnOn) setTimeout(onTurnOn, 50);
      }}
      hitSlop={8}
      accessibilityRole="switch"
      accessibilityState={{ checked: on }}
      accessibilityLabel="Quiz voice"
      style={({ pressed }) => [
        styles.btn,
        on ? styles.on : styles.off,
        pressed && { transform: [{ scale: 0.9 }] },
      ]}
    >
      <Feather
        name={on ? "volume-2" : "volume-x"}
        size={18}
        color={on ? "#0B1220" : ndText("#FFFFFF")}
      />
    </Pressable>
  );
});

const darkStyles = StyleSheet.create({
  btn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
  },
  on: { backgroundColor: VOICE_ON, borderColor: VOICE_ON },
  off: {
    backgroundColor: "rgba(255,255,255,0.08)",
    borderColor: "rgba(255,255,255,0.35)",
  },
});
const styles = ndStyles(darkStyles);
