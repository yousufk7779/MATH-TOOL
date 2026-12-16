/**
 * NEW DESIGN class screen (Class 7–12). Same subjects and the same destinations as the old class
 * screens, plus Start Quiz and My Imp. Questions. Colours: theme.ts SUBJECT_COLOURS (all different).
 * Class 11 and 12: no Science tile; Physics, Chemistry, Zoology and Botany sit directly here.
 */
import React, { useCallback, useState } from "react";
import {
  useFocusEffect,
  useNavigation,
  useRoute,
} from "@react-navigation/native";

import { getBookmarks } from "@/utils/bookmarks";
import { C7_URDU_TOPIC } from "@/data/c7Urdu";
import { SUBJECT_COLOURS as S } from "@/new-design/theme";
import { lastClassStore } from "@/new-design/prefs";
import { classOf } from "@/new-design/nav";
import { TileGrid, TileItem } from "@/new-design/Tile";
import { TileScreen, useContentWidth } from "@/new-design/screens/TileScreen";

type Go = (route: string, params?: any) => void;
type Sub = Omit<TileItem, "onPress"> & { to: [string, any?] };

function subjectsOf(cls: string): Sub[] {
  const n = cls.replace("Class ", "");
  if (cls === "Class 11" || cls === "Class 12") {
    const sci = `${cls} Science`;
    const arts = `${cls} Arts`;
    const list = (topic: string, subject: string) =>
      ["ChapterList", { subject, topic, className: cls }] as [string, any];
    return [
      {
        key: "english",
        label: "English",
        icon: "📖",
        colors: S.english,
        to: [`Class${n}English`],
      },
      {
        key: "maths",
        label: "Mathematics",
        icon: "📐",
        colors: S.maths,
        to: list("Mathematics", sci),
      },
      {
        key: "physics",
        label: "Physics",
        icon: "⚡",
        colors: S.physics,
        to: list("Physics", sci),
      },
      {
        key: "chemistry",
        label: "Chemistry",
        icon: "🧪",
        colors: S.chemistry,
        to: list("Chemistry", sci),
      },
      {
        key: "zoology",
        label: "Zoology",
        icon: "🦁",
        colors: S.zoology,
        to: list("Zoology", sci),
      },
      {
        key: "botany",
        label: "Botany",
        icon: "🌿",
        colors: S.botany,
        to: list("Botany", sci),
      },
      {
        key: "education",
        label: "Education",
        icon: "🎓",
        colors: S.education,
        to: list("Education", arts),
      },
      {
        key: "pol",
        label: "Political Science",
        icon: "🏛️",
        colors: S.polScience,
        to: list("Political Science", arts),
      },
      {
        key: "quiz",
        label: "Start Quiz",
        icon: "🎯",
        colors: S.quiz,
        to: ["Quiz", { className: cls }],
      },
    ];
  }
  const english: Sub = {
    key: "english",
    label: "English",
    icon: "📝",
    colors: S.english,
    to: [`Class${n}English`],
  };
  const quiz: Sub = {
    key: "quiz",
    label: "Start Quiz",
    icon: "🎯",
    colors: S.quiz,
    // Class 10 opened the quiz with no class (it is the default class), exactly as before
    to: cls === "Class 10" ? ["Quiz"] : ["Quiz", { className: cls }],
  };
  if (cls === "Class 10") {
    return [
      english,
      {
        key: "maths",
        label: "Mathematics",
        icon: "📘",
        colors: S.maths,
        to: ["ChapterList", { subject: "Mathematics" }],
      },
      {
        key: "urdu",
        label: "Urdu",
        icon: "📚",
        colors: S.urdu,
        to: ["Class10Urdu"],
      },
      {
        key: "science",
        label: "Science",
        icon: "🔬",
        colors: S.science,
        to: ["ScienceTopics"],
      },
      {
        key: "sst",
        label: "Social Science",
        icon: "🌍",
        colors: S.social,
        to: ["Class10SocialScience"],
      },
      quiz,
    ];
  }
  const maths: Sub = {
    key: "maths",
    label: "Mathematics",
    icon: "📘",
    colors: S.maths,
    to: ["ChapterList", { subject: cls, topic: "Mathematics" }],
  };
  const urdu: Sub = {
    key: "urdu",
    label: "Urdu",
    icon: "📚",
    colors: S.urdu,
    to:
      cls === "Class 7"
        ? [
            "ChapterList",
            {
              subject: "Class 7 Urdu",
              topic: C7_URDU_TOPIC,
              className: "Class 7",
            },
          ]
        : [`Class${n}Urdu`],
  };
  const science: Sub = {
    key: "science",
    label: "Science",
    icon: "🔬",
    colors: S.science,
    to:
      cls === "Class 9"
        ? ["ScienceTopics", { className: "Class 9" }]
        : ["ChapterList", { subject: `${cls} Science`, topic: "Science" }],
  };
  const sst: Sub = {
    key: "sst",
    label: "Social Science",
    icon: cls === "Class 9" ? "🌍" : "📜",
    colors: S.social,
    to: [`Class${n}SocialScience`],
  };
  return [english, maths, urdu, science, sst, quiz];
}

export default function NewClassScreen() {
  const navigation = useNavigation<any>();
  const route = useRoute<any>();
  const cls = classOf(route) || "Class 10";
  const width = useContentWidth();
  const [saved, setSaved] = useState(0);

  // this class is "My Class" now; refresh the starred-question count when the screen comes back
  useFocusEffect(
    useCallback(() => {
      lastClassStore.set(cls);
      let alive = true;
      getBookmarks(cls).then((b) => alive && setSaved(b.length));
      return () => {
        alive = false;
      };
    }, [cls]),
  );

  const go: Go = (r, params) => navigation.navigate(r, params);
  const items: TileItem[] = [
    ...subjectsOf(cls).map(({ to, ...s }) => ({
      ...s,
      onPress: () => go(to[0], to[1]),
    })),
    {
      key: "important",
      label: "My Imp. Questions",
      iconName: "star",
      colors: S.important,
      badge: saved > 0 ? saved : undefined,
      onPress: () => go("Bookmarks", { className: cls }),
    },
  ];

  return (
    <TileScreen label={cls}>
      <TileGrid items={items} width={width} />
    </TileScreen>
  );
}
