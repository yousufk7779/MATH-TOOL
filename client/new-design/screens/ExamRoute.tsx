/**
 * NEW DESIGN Exam Mode, step by step (the exam itself, its timer, rules and scoring are the EXISTING
 * ExamScreen, unchanged):
 *   1. the class's subject tiles
 *   2. (a subject) a "Whole subject" tile and the subject's chapter tiles
 *   3. (a chapter or the whole subject) two time boxes, then Start exam
 *      chapter: 10 min · 20 min      whole subject: 30 min · 1 hour   (1 question = 1 minute)
 * Each step is its own screen on the "Exam" route, so Back goes one step back.
 */
import React, { useEffect, useState } from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";

import ExamScreen from "@/screens/ExamScreen";
import { getChapterGradient } from "@/data/chapters";
import { examChapters, examSupply } from "@/utils/exam-engine";
import { SUBJECT_THEME, quizSubjectsFor } from "@/utils/quizSubjects";
import { useUrduFonts } from "@/utils/urduFont";
import {
  PINK,
  SUBJECT_BY_NAME,
  accentText,
  withAlpha,
} from "@/new-design/theme";
import { TileGrid, TileItem } from "@/new-design/Tile";
import { PinkButton, Pressy, T, usePalette } from "@/new-design/ui";
import { TileScreen, useContentWidth } from "@/new-design/screens/TileScreen";
import { Frame } from "@/new-design/Frame";

/** new-design-only exam lengths (EXAM_SIZES in exam-engine.ts stays as it is for the old design) */
const CHAPTER_SIZES = [10, 20];
const WHOLE_SIZES = [30, 60];
const timeText = (n: number) => (n === 60 ? "1 hour" : `${n} min`);

export default function ExamRoute() {
  const route = useRoute<any>();
  const p = route.params || {};
  if (p.size) return <ExamScreen />;
  if (p.chapterId) return <TimeStep />;
  if (p.subject) return <ChapterStep />;
  return <SubjectStep />;
}

const colourOf = (subject: string) =>
  SUBJECT_BY_NAME[subject] ||
  SUBJECT_THEME[subject]?.colors || ["#00C6FF", "#0072FF"];

/* step 1: subjects */
function SubjectStep() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const width = useContentWidth();
  const cls: string = route.params?.className || "Class 10";
  const items: TileItem[] = quizSubjectsFor(cls).map((m) => ({
    key: m.subject,
    label: m.subject,
    icon: SUBJECT_THEME[m.subject]?.emoji,
    colors: colourOf(m.subject),
    onPress: () =>
      navigation.push("Exam", { className: cls, subject: m.subject }),
  }));
  return (
    <TileScreen label={`${cls} Exam Mode`}>
      <TileGrid items={items} width={width} />
    </TileScreen>
  );
}

/* step 2: whole subject + chapters (only chapters that have MCQs) */
function ChapterStep() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const pal = usePalette();
  const width = useContentWidth();
  const cls: string = route.params?.className || "Class 10";
  const subject: string = route.params.subject;
  const urdu = subject === "Urdu";
  useUrduFonts(urdu);
  const [offered, setOffered] = useState<
    { id: string; name: string; n: number }[] | null
  >(null);

  useEffect(() => {
    let alive = true;
    const chapters = examChapters(cls, subject);
    Promise.all(
      chapters.map(async (c, i) => ({
        id: c.id,
        name: c.name,
        n: i + 1,
        has: (await examSupply([c])) > 0,
      })),
    ).then((list) => {
      if (alive) setOffered(list.filter((c) => c.has));
    });
    return () => {
      alive = false;
    };
  }, [cls, subject]);

  const go = (chapterId: string, chapterLabel: string) =>
    navigation.push("Exam", {
      className: cls,
      subject,
      chapterId,
      chapterLabel,
    });
  const whole: TileItem = {
    key: "all",
    label: "Whole subject",
    icon: "📚",
    colors: colourOf(subject),
    outline: true,
    onPress: () => go("all", "Whole subject"),
  };
  const chapters: TileItem[] = (offered || []).map((c) => ({
    key: c.id,
    label: c.name,
    number: c.n,
    colors: getChapterGradient(c.id),
    onPress: () => go(c.id, `Chapter ${c.n}`),
  }));

  return (
    <TileScreen label={`${cls} Exam Mode · ${subject}`}>
      {!offered ? (
        <ActivityIndicator size="large" color={accentText(pal)} />
      ) : (
        <View style={{ width, gap: 10 }}>
          <TileGrid items={[whole]} width={width} minHeight={72} />
          <TileGrid
            items={chapters}
            width={width}
            minHeight={72}
            labelSize={13}
            indexOffset={1}
            urdu={urdu}
          />
        </View>
      )}
    </TileScreen>
  );
}

/* step 3: time, then Start exam */
function TimeStep() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const pal = usePalette();
  const width = useContentWidth();
  const { className, subject, chapterId, chapterLabel } = route.params;
  const sizes = chapterId === "all" ? WHOLE_SIZES : CHAPTER_SIZES;
  const [size, setSize] = useState(sizes[0]);

  return (
    <Frame
      themed
      label={`${className} Exam Mode · ${subject} · ${chapterLabel}`}
    >
      <View style={styles.center}>
        <View style={{ width: Math.min(width, 420), alignItems: "center" }}>
          <View style={styles.boxes}>
            {sizes.map((n) => {
              const on = n === size;
              return (
                <Pressy
                  key={n}
                  onPress={() => setSize(n)}
                  scaleTo={0.95}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: on }}
                  accessibilityLabel={timeText(n)}
                  style={[
                    styles.box,
                    {
                      borderColor: on ? PINK : pal.line,
                      backgroundColor: on
                        ? withAlpha(PINK, pal.mode === "dark" ? 0.16 : 0.1)
                        : pal.surface,
                    },
                  ]}
                >
                  <T
                    weight="bold"
                    size={20}
                    color={on ? accentText(pal) : pal.text}
                  >
                    {timeText(n)}
                  </T>
                </Pressy>
              );
            })}
          </View>
          <PinkButton
            label="Start exam"
            icon="clock"
            onPress={() =>
              navigation.push("Exam", {
                className,
                subject,
                chapterId,
                chapterLabel,
                size,
              })
            }
            style={styles.start}
          />
          <T size={12.5} color={pal.text3} style={styles.note}>
            1 minute per question. You can change answers until you submit. When
            the time is up, the exam is submitted automatically.
          </T>
        </View>
      </View>
    </Frame>
  );
}

const styles = StyleSheet.create({
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  boxes: { flexDirection: "row", justifyContent: "center", gap: 14 },
  box: {
    width: 124,
    height: 60,
    borderRadius: 18,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },
  start: { alignSelf: "stretch", marginTop: 26 },
  note: { textAlign: "center", lineHeight: 18, marginTop: 14 },
});
