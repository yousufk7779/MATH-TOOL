/**
 * NEW DESIGN chapter list: numbered chapter tiles (2 per row) in the chapter colours, book order.
 * Same lists and the same chapter pages as the old ChapterList. Urdu: right to left, Nastaliq.
 * Political Science 11/12: Part A and Part B become two panels.
 */
import React from "react";
import { ActivityIndicator, View } from "react-native";
import { useNavigation, useRoute } from "@react-navigation/native";

import {
  Chapter,
  class10Chapters,
  getChapterGradient,
  otherSubjectsData,
} from "@/data/chapters";
import { isUrduSubject, useUrduFonts } from "@/utils/urduFont";
import { Panel } from "@/new-design/Panel";
import { PART_COLOURS } from "@/new-design/theme";
import { useIsLandscape } from "@/hooks/useIsLandscape";
import {
  TileGrid,
  TileItem,
  cellOf,
  gridLayout,
  labelSizeFor,
} from "@/new-design/Tile";
import { T, usePalette } from "@/new-design/ui";
import { TileScreen, useContentWidth } from "@/new-design/screens/TileScreen";

// Political Science: where Part A and Part B start (as the old list's banners)
const PARTS: Record<
  string,
  { a: string; b: string; titleA: string; titleB: string }
> = {
  "c12-pol-1": {
    a: "c12-pol-1",
    b: "c12-pol-8",
    titleA: "Part A · Contemporary World Politics",
    titleB: "Part B · Politics in India since Independence",
  },
  "c11-pol-1": {
    a: "c11-pol-1",
    b: "c11-pol-11",
    titleA: "Part A · Indian Constitution at Work",
    titleB: "Part B · Political Theory",
  },
};

export default function ChapterTilesScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const p = usePalette();
  const width = useContentWidth();
  const land = useIsLandscape();

  const subject: string = route.params?.subject || "Mathematics";
  const topic: string = route.params?.topic || "";
  const urdu = isUrduSubject(subject);
  const urduReady = useUrduFonts(urdu);
  const className: string =
    route.params?.className ||
    (subject.includes("Class") ? `Class ${subject.split(" ")[1]}` : "Class 10");

  const chapters: Chapter[] =
    subject === "Mathematics"
      ? class10Chapters
      : (otherSubjectsData[subject]?.[topic] ?? []);

  const title = urdu
    ? "Urdu"
    : topic === "Civics" &&
        (className === "Class 10" || className === "Class 9")
      ? "Political Science"
      : topic === "Lessons"
        ? "Urdu"
        : topic || subject;

  const tile = (c: Chapter): TileItem => ({
    key: c.id,
    label: c.name,
    number: c.number,
    colors: getChapterGradient(c.id),
    testID: `chapter-card-${c.id}`,
    onPress: () =>
      navigation.navigate("Solution", {
        chapterId: c.id,
        chapterName: c.name,
        className,
      }),
  });

  const parts = chapters.length ? PARTS[chapters[0].id] : undefined;
  let body: React.ReactNode;
  if (urdu && !urduReady) {
    body = <ActivityIndicator size="large" color={p.text2} />;
  } else if (!chapters.length) {
    body = (
      <T
        size={15}
        color={p.text2}
        style={{ textAlign: "center", paddingHorizontal: 24 }}
      >
        Chapters for this subject are coming soon.
      </T>
    );
  } else if (parts) {
    const iB = chapters.findIndex((c) => c.id === parts.b);
    const inner = width - 2 * 12 - 3;
    const groups: [string, Chapter[], string[]][] = [
      [parts.titleA, chapters.slice(0, iB), PART_COLOURS.sky],
      [parts.titleB, chapters.slice(iB), PART_COLOURS.amber],
    ];
    // one label size for both parts
    const size = labelSizeFor(
      chapters.map(tile),
      cellOf(inner, land, true),
      13,
    );
    // one tile height for both parts, known before drawing
    const tileH = Math.max(
      ...groups.map(
        ([, list]) =>
          gridLayout(list.map(tile), inner, land, {
            labelSize: size,
            minHeight: 72,
          }).height,
      ),
    );
    body = (
      <View style={{ width, gap: 12 }}>
        {groups.map(([t, list, colors], g) => (
          <Panel key={t} title={t} colors={colors} palette={p}>
            <TileGrid
              width={inner}
              minHeight={tileH}
              labelSize={size}
              items={list.map(tile)}
              indexOffset={g * 8}
            />
          </Panel>
        ))}
      </View>
    );
  } else {
    body = (
      <TileGrid
        width={width}
        urdu={urdu}
        minHeight={72}
        labelSize={urdu ? 15 : 13}
        items={chapters.map(tile)}
      />
    );
  }

  return <TileScreen label={`${className} ${title} · Select your chapter`}>{body}</TileScreen>;
}
