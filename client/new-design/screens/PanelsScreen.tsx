/**
 * NEW DESIGN one-screen panels: tapping Science (9–10), Social Science (7–10), English (all classes)
 * or Urdu (8–10) opens ONE screen where every part (Physics, History, Prose, حصۂ نثر …) is a panel with
 * its chapter tiles. Parts, names and topics are those of the old chooser screens; their colours too,
 * except that purple ones are replaced (owner: no purple in the new design).
 */
import React from "react";
import { ActivityIndicator, View } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";

import { otherSubjectsData, getChapterGradient } from "@/data/chapters";
import { useUrduFonts } from "@/utils/urduFont";
import { Panel } from "@/new-design/Panel";
import { useIsLandscape } from "@/hooks/useIsLandscape";
import { PART_COLOURS as C } from "@/new-design/theme";
import {
  TileGrid,
  TileItem,
  cellOf,
  gridLayout,
  labelSizeFor,
} from "@/new-design/Tile";
import { usePalette } from "@/new-design/ui";
import { TileScreen, useContentWidth } from "@/new-design/screens/TileScreen";

type Part = { topic: string; title: string; colors: string[] };

// old chooser screens, part by part (same names, topics and capsule colours)
const ENGLISH_5: Part[] = [
  { topic: "Prose", title: "Prose", colors: C.pink },
  { topic: "Poetry", title: "Poetry", colors: C.sky },
  { topic: "Short Stories", title: "Short Stories", colors: C.amber },
  { topic: "Play", title: "Play", colors: C.green },
  {
    topic: "Grammar & Writing Skills",
    title: "Grammar & Writing",
    colors: C.teal,
  },
];
const SENIOR_ENGLISH = (a: string, b: string): Part[] => [
  { topic: a, title: a, colors: C.red },
  { topic: b, title: b, colors: C.sky },
  { topic: "Writing & Grammar", title: "Writing & Grammar", colors: C.amber },
];
const SST = (polTitle: string, economics: boolean): Part[] => [
  { topic: "History", title: "History", colors: C.orange },
  { topic: "Geography", title: "Geography", colors: C.greenLeaf },
  { topic: "Civics", title: polTitle, colors: C.sky },
  ...(economics
    ? [{ topic: "Economics", title: "Economics", colors: C.gold }]
    : []),
];
const URDU_PROSE: Part = {
  topic: "Prose",
  title: "حصۂ نثر",
  colors: C.pink,
};
const URDU_GHAZALS: Part = {
  topic: "Ghazals",
  title: "غزلیات",
  colors: C.sky,
};
const URDU_GRAMMAR: Part = {
  topic: "Grammar & Writing",
  title: "قواعد اور تخلیقی کام",
  colors: C.teal,
};

const SCREENS: Record<
  string,
  {
    subject: string;
    className: string;
    title: string;
    parts: Part[];
    urdu?: boolean;
  }
> = {
  Class7English: {
    subject: "Class 7 English",
    className: "Class 7",
    title: "English",
    parts: [
      { topic: "Melody", title: "Melody", colors: C.pink },
      { topic: "Let's Read", title: "Let's Read", colors: C.sky },
    ],
  },
  Class8English: {
    subject: "Class 8 English",
    className: "Class 8",
    title: "English",
    parts: ENGLISH_5.slice(0, 4),
  },
  Class9English: {
    subject: "Class 9 English",
    className: "Class 9",
    title: "English",
    parts: ENGLISH_5.map((p) =>
      p.topic === "Play" ? { ...p, topic: "Plays", title: "Plays" } : p,
    ),
  },
  Class10English: {
    subject: "Class 10 English",
    className: "Class 10",
    title: "English",
    parts: ENGLISH_5,
  },
  Class11English: {
    subject: "Class 11 English",
    className: "Class 11",
    title: "English",
    parts: SENIOR_ENGLISH("Hornbill", "Snapshots"),
  },
  Class12English: {
    subject: "Class 12 English",
    className: "Class 12",
    title: "English",
    parts: SENIOR_ENGLISH("Flamingo", "Vistas"),
  },
  Class7SocialScience: {
    subject: "Class 7 Social Science",
    className: "Class 7",
    title: "Social Science",
    parts: SST("Civics", false),
  },
  Class8SocialScience: {
    subject: "Class 8 Social Science",
    className: "Class 8",
    title: "Social Science",
    parts: SST("Civics", false),
  },
  Class9SocialScience: {
    subject: "Class 9 Social Science",
    className: "Class 9",
    title: "Social Science",
    parts: SST("Political Science", true),
  },
  Class10SocialScience: {
    subject: "Class 10 Social Science",
    className: "Class 10",
    title: "Social Science",
    parts: SST("Political Science", false),
  },
  Class8Urdu: {
    subject: "Class 8 Urdu",
    className: "Class 8",
    title: "Urdu",
    urdu: true,
    parts: [URDU_PROSE, { topic: "Nazms", title: "حصۂ نظم", colors: C.amber }],
  },
  Class9Urdu: {
    subject: "Class 9 Urdu",
    className: "Class 9",
    title: "Urdu",
    urdu: true,
    parts: [
      URDU_PROSE,
      URDU_GHAZALS,
      {
        topic: "Nazms",
        title: "نظمیں اور مثنوی",
        colors: C.amber,
      },
      URDU_GRAMMAR,
    ],
  },
  Class10Urdu: {
    subject: "Class 10 Urdu",
    className: "Class 10",
    title: "Urdu",
    urdu: true,
    parts: [
      URDU_PROSE,
      URDU_GHAZALS,
      {
        topic: "Qasida, Naat & Marsiya",
        title: "قصیدہ، نعت اور مرثیہ",
        colors: C.green,
      },
      {
        topic: "Nazms, Rubaiyat & Qita",
        title: "نظمیں، رباعیات اور قطعہ",
        colors: C.amber,
      },
      URDU_GRAMMAR,
    ],
  },
};

const SCIENCE_PARTS: Part[] = [
  { topic: "Physics", title: "Physics", colors: C.orange },
  { topic: "Chemistry", title: "Chemistry", colors: C.sky },
  { topic: "Biology", title: "Life Science", colors: C.greenLeaf },
];

export default function PanelsScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const p = usePalette();
  const width = useContentWidth();
  const land = useIsLandscape();

  // Science (Class 9 and 10) keeps the old ScienceTopics route and its params
  const cfg =
    route.name === "ScienceTopics"
      ? {
          subject: route.params?.className
            ? `${route.params.className} Science`
            : "Science",
          className: route.params?.className || "Class 10",
          title: "Science",
          parts: SCIENCE_PARTS,
          urdu: false,
        }
      : SCREENS[route.name];
  const urduReady = useUrduFonts(!!cfg?.urdu);
  if (!cfg) return null;
  const urdu = !!cfg.urdu;
  // panel padding (12) + border on each side
  const inner = width - 2 * 12 - 3;
  const tilesOf = (topic: string): TileItem[] =>
    (otherSubjectsData[cfg.subject]?.[topic] ?? []).map((c) => ({
      key: c.id,
      label: c.name,
      number: c.number,
      colors: getChapterGradient(c.id),
      testID: `chapter-card-${c.id}`,
      onPress: () =>
        navigation.navigate("Solution", {
          chapterId: c.id,
          chapterName: c.name,
          className: cfg.className,
        }),
    }));
  // one label size for every panel of the screen
  const size = urdu
    ? 15
    : labelSizeFor(
        cfg.parts.flatMap((part) => tilesOf(part.topic)),
        cellOf(inner, land, true),
        13,
      );
  // one tile height for every panel, known before drawing (Urdu tiles are measured)
  const tileH = urdu
    ? 72
    : Math.max(
        72,
        ...cfg.parts.map(
          (part) =>
            gridLayout(tilesOf(part.topic), inner, land, {
              labelSize: size,
              minHeight: 72,
            }).height,
        ),
      );
  // tile fade-in keeps counting across panels
  const offsets: number[] = [];
  cfg.parts.reduce((n, part, i) => {
    offsets[i] = n;
    return n + (otherSubjectsData[cfg.subject]?.[part.topic]?.length ?? 0);
  }, 0);

  return (
    <TileScreen label={`${cfg.className} ${cfg.title} · Select your chapter`}>
      {urdu && !urduReady ? (
        <ActivityIndicator size="large" color={p.text2} />
      ) : (
        <View style={{ width, gap: 12 }}>
          {cfg.parts.map((part, i) => {
            const items = tilesOf(part.topic);
            if (!items.length) return null;
            return (
              <Panel
                key={part.topic}
                title={part.title}
                colors={part.colors}
                palette={p}
                urdu={urdu}
              >
                <TileGrid
                  width={inner}
                  urdu={urdu}
                  minHeight={tileH}
                  labelSize={size}
                  indexOffset={offsets[i]}
                  items={items}
                />
              </Panel>
            );
          })}
        </View>
      )}
    </TileScreen>
  );
}
