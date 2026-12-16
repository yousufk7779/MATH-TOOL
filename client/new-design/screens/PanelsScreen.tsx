/**
 * NEW DESIGN one-screen panels: tapping Science (9–10), Social Science (7–10), English (all classes)
 * or Urdu (8–10) opens ONE screen where every part (Physics, History, Prose, حصۂ نثر …) is a panel with
 * its chapter tiles. Parts, names, topics and colours are those of the old chooser screens.
 */
import React from "react";
import { ActivityIndicator, View } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";

import { JiguuColors } from "@/constants/theme";
import { otherSubjectsData, getChapterGradient } from "@/data/chapters";
import { useUrduFonts } from "@/utils/urduFont";
import { Panel } from "@/new-design/Panel";
import { TileGrid } from "@/new-design/Tile";
import { usePalette } from "@/new-design/ui";
import { TileScreen, useContentWidth } from "@/new-design/screens/TileScreen";

const G = JiguuColors.gradients;
type Part = { topic: string; title: string; colors: string[] };

// old chooser screens, part by part (same names, topics and capsule colours)
const ENGLISH_5: Part[] = [
  { topic: "Prose", title: "Prose", colors: ["#EC008C", "#FC6767"] },
  { topic: "Poetry", title: "Poetry", colors: ["#00C6FF", "#0072FF"] },
  {
    topic: "Short Stories",
    title: "Short Stories",
    colors: ["#F39C12", "#D35400"],
  },
  { topic: "Play", title: "Play", colors: ["#00B09B", "#96C93D"] },
  {
    topic: "Grammar & Writing Skills",
    title: "Grammar & Writing",
    colors: ["#E040FB", "#7B1FA2"],
  },
];
const SENIOR_ENGLISH = (a: string, b: string): Part[] => [
  { topic: a, title: a, colors: ["#FF416C", "#FF4B2B"] },
  { topic: b, title: b, colors: ["#4776E6", "#8E54E9"] },
  {
    topic: "Writing & Grammar",
    title: "Writing & Grammar",
    colors: ["#F39C12", "#D35400"],
  },
];
const SST = (polTitle: string, economics: boolean): Part[] => [
  { topic: "History", title: "History", colors: G.deepOrange },
  { topic: "Geography", title: "Geography", colors: G.green },
  { topic: "Civics", title: polTitle, colors: G.purple },
  ...(economics
    ? [{ topic: "Economics", title: "Economics", colors: G.gold }]
    : []),
];
const URDU_PROSE: Part = {
  topic: "Prose",
  title: "حصۂ نثر",
  colors: ["#EC008C", "#FC6767"],
};
const URDU_GHAZALS: Part = {
  topic: "Ghazals",
  title: "غزلیات",
  colors: ["#00C6FF", "#0072FF"],
};
const URDU_GRAMMAR: Part = {
  topic: "Grammar & Writing",
  title: "قواعد اور تخلیقی کام",
  colors: ["#E040FB", "#7B1FA2"],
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
      { topic: "Melody", title: "Melody", colors: ["#EC008C", "#FC6767"] },
      {
        topic: "Let's Read",
        title: "Let's Read",
        colors: ["#00C6FF", "#0072FF"],
      },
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
    title: "اردو",
    urdu: true,
    parts: [
      URDU_PROSE,
      { topic: "Nazms", title: "حصۂ نظم", colors: ["#F39C12", "#D35400"] },
    ],
  },
  Class9Urdu: {
    subject: "Class 9 Urdu",
    className: "Class 9",
    title: "اردو",
    urdu: true,
    parts: [
      URDU_PROSE,
      URDU_GHAZALS,
      {
        topic: "Nazms",
        title: "نظمیں اور مثنوی",
        colors: ["#F39C12", "#D35400"],
      },
      URDU_GRAMMAR,
    ],
  },
  Class10Urdu: {
    subject: "Class 10 Urdu",
    className: "Class 10",
    title: "اردو",
    urdu: true,
    parts: [
      URDU_PROSE,
      URDU_GHAZALS,
      {
        topic: "Qasida, Naat & Marsiya",
        title: "قصیدہ، نعت اور مرثیہ",
        colors: ["#00B09B", "#96C93D"],
      },
      {
        topic: "Nazms, Rubaiyat & Qita",
        title: "نظمیں، رباعیات اور قطعہ",
        colors: ["#F39C12", "#D35400"],
      },
      URDU_GRAMMAR,
    ],
  },
};

const SCIENCE_PARTS: Part[] = [
  { topic: "Physics", title: "Physics", colors: G.deepOrange },
  { topic: "Chemistry", title: "Chemistry", colors: G.purple },
  { topic: "Biology", title: "Life Science", colors: G.green },
];

export default function PanelsScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const p = usePalette();
  const width = useContentWidth();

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
  // tile fade-in keeps counting across panels
  const offsets: number[] = [];
  cfg.parts.reduce((n, part, i) => {
    offsets[i] = n;
    return n + (otherSubjectsData[cfg.subject]?.[part.topic]?.length ?? 0);
  }, 0);

  return (
    <TileScreen title={cfg.title} urdu={urdu}>
      {urdu && !urduReady ? (
        <ActivityIndicator size="large" color={p.text2} />
      ) : (
        <View style={{ width, gap: 12 }}>
          {cfg.parts.map((part, i) => {
            const chapters = otherSubjectsData[cfg.subject]?.[part.topic] ?? [];
            if (!chapters.length) return null;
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
                  minHeight={urdu ? 70 : 66}
                  labelSize={13.5}
                  indexOffset={offsets[i]}
                  items={chapters.map((c) => ({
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
                  }))}
                />
              </Panel>
            );
          })}
        </View>
      )}
    </TileScreen>
  );
}
