/**
 * NEW DESIGN "Quiz" route: with no subject it shows only the subject tiles (old quiz colours and
 * emoji, no tool row); a tile opens the EXISTING quiz screen, which starts that subject's quiz at once.
 * Daily Challenge, mistake practice and a chosen subject go straight to the existing quiz screen.
 */
import React from "react";
import { useNavigation, useRoute } from "@react-navigation/native";

import QuizScreen from "@/screens/QuizScreen";
import {
  SUBJECT_THEME,
  isSeniorClass,
  quizSubjectsFor,
} from "@/utils/quizSubjects";
import { TileGrid } from "@/new-design/Tile";
import { TileScreen, useContentWidth } from "@/new-design/screens/TileScreen";

export default function QuizRoute() {
  const route = useRoute<any>();
  const params = route.params || {};
  if (params.daily || params.mistakes || params.subject) return <QuizScreen />;
  return <QuizMenu className={params.className} />;
}

function QuizMenu({ className }: { className?: string }) {
  const navigation = useNavigation<any>();
  const width = useContentWidth();
  const cls = className || "Class 10";
  const senior = isSeniorClass(cls);

  const items = quizSubjectsFor(cls).map((m) => ({
    key: m.subject,
    label: senior ? m.label : m.subject,
    icon: SUBJECT_THEME[m.subject].emoji,
    colors: SUBJECT_THEME[m.subject].colors,
    testID: `button-quiz-${m.subject}`,
    onPress: () => navigation.push("Quiz", { className, subject: m.subject }),
  }));

  return (
    <TileScreen title={`Quiz · ${cls}`}>
      <TileGrid items={items} width={width} />
    </TileScreen>
  );
}
