import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { JiguuColors } from "@/constants/theme";
import HomeScreen from "@/screens/HomeScreen";
import ChapterListScreen from "@/screens/ChapterListScreen";
import SolutionScreen from "@/screens/SolutionScreen";
import QuickNotesScreen from "@/screens/QuickNotesScreen";
import NewsEventsScreen from "@/screens/NewsEventsScreen";
import AboutEducatorScreen from "@/screens/AboutEducatorScreen";
import { GlobalPYQScreen } from "@/screens/GlobalPYQScreen";
import ScienceTopicsScreen from "@/screens/ScienceTopicsScreen";

import { Note } from "@/utils/storage";
import NoteEditorScreen from "@/screens/NoteEditorScreen";
import QuizScreen from "@/screens/QuizScreen";
import MistakeBookScreen from "@/screens/MistakeBookScreen";
import ExamScreen from "@/screens/ExamScreen";
import BookmarksScreen from "@/screens/BookmarksScreen";
import SearchScreen from "@/screens/SearchScreen";
import ProgressScreen from "@/screens/ProgressScreen";

import ClassSelectorScreen from "@/screens/ClassSelectorScreen";
import Class12Screen from "@/screens/Class12Screen";
import Class12ScienceScreen from "@/screens/Class12ScienceScreen";
import Class12BiologyScreen from "@/screens/Class12BiologyScreen";
import Class12EnglishScreen from "@/screens/Class12EnglishScreen";
import Class11Screen from "@/screens/Class11Screen";
import Class11ScienceScreen from "@/screens/Class11ScienceScreen";
import Class11BiologyScreen from "@/screens/Class11BiologyScreen";
import Class11EnglishScreen from "@/screens/Class11EnglishScreen";
import Class9Screen from "@/screens/Class9Screen";
import Class8Screen from "@/screens/Class8Screen";
import Class8SocialScienceScreen from "@/screens/Class8SocialScienceScreen";
import Class7Screen from "@/screens/Class7Screen";
import Class7EnglishScreen from "@/screens/Class7EnglishScreen";
import Class7SocialScienceScreen from "@/screens/Class7SocialScienceScreen";
import Class9SocialScienceScreen from "@/screens/Class9SocialScienceScreen";
import Class10SocialScienceScreen from "@/screens/Class10SocialScienceScreen";
import Class10EnglishScreen from "@/screens/Class10EnglishScreen";
import Class9EnglishScreen from "@/screens/Class9EnglishScreen";
import Class8EnglishScreen from "@/screens/Class8EnglishScreen";
import Class8UrduScreen from "@/screens/Class8UrduScreen";
import Class9UrduScreen from "@/screens/Class9UrduScreen";
import Class10UrduScreen from "@/screens/Class10UrduScreen";

export type RootStackParamList = {
  ClassSelector: undefined;
  Home: undefined;
  Class12: undefined;
  Class12Science: undefined;
  Class12Biology: undefined;
  Class12English: undefined;
  Class11: undefined;
  Class11Science: undefined;
  Class11Biology: undefined;
  Class11English: undefined;
  Class9: undefined;
  Class8: undefined;
  Class7: undefined;
  Class8SocialScience: { className?: string } | undefined;
  Class7English: undefined;
  Class7SocialScience: { className?: string } | undefined;
  Class9SocialScience: { className?: string } | undefined;
  Class10SocialScience: { className?: string } | undefined;
  Class10English: undefined;
  Class9English: undefined;
  Class8English: undefined;
  Class8Urdu: undefined;
  Class9Urdu: undefined;
  Class10Urdu: undefined;
  ScienceTopics: { className?: string } | undefined;
  ChapterList:
    | { subject?: string; topic?: string; className?: string }
    | undefined;
  Solution: {
    chapterId: string;
    chapterName: string;
    exerciseId?: string;
    questionId?: string;
    className?: string;
    /** opened from My Important: the card to show */
    jump?: { section: "overview" | "exercises" | "mcq"; sub?: string; cid: number; title?: string };
  };
  QuickNotes: { className?: string } | undefined;
  NoteEditor: { note?: Note; className?: string } | undefined;
  Quiz:
    | {
        className?: string;
        daily?: boolean;
        mistakes?: string;
        /** NEW DESIGN trial: start this subject's quiz at once */
        subject?: string;
      }
    | undefined;
  Mistakes: { className: string };
  Exam: {
    className: string;
    /** NEW DESIGN trial: the new Exam Mode steps (subject → chapter or "all" → time, then start) */
    subject?: string;
    chapterId?: string;
    chapterLabel?: string;
    size?: number;
  };
  Bookmarks: { className: string };
  Search: { className?: string } | undefined;
  Progress: { className?: string } | undefined;
  NewsEvents: { className?: string } | undefined;
  AboutEducator: { className?: string } | undefined;
  GlobalPYQ: { className?: string } | undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function RootStackNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: "none",
        contentStyle: { backgroundColor: JiguuColors.background },
      }}
    >
      <Stack.Screen name="ClassSelector" component={ClassSelectorScreen} />
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Class12" component={Class12Screen} />
      <Stack.Screen name="Class12Science" component={Class12ScienceScreen} />
      <Stack.Screen name="Class12Biology" component={Class12BiologyScreen} />
      <Stack.Screen name="Class12English" component={Class12EnglishScreen} />
      <Stack.Screen name="Class11" component={Class11Screen} />
      <Stack.Screen name="Class11Science" component={Class11ScienceScreen} />
      <Stack.Screen name="Class11Biology" component={Class11BiologyScreen} />
      <Stack.Screen name="Class11English" component={Class11EnglishScreen} />
      <Stack.Screen name="Class9" component={Class9Screen} />
      <Stack.Screen name="Class8" component={Class8Screen} />
      <Stack.Screen name="Class7" component={Class7Screen} />
      <Stack.Screen name="Class7English" component={Class7EnglishScreen} />
      <Stack.Screen
        name="Class7SocialScience"
        component={Class7SocialScienceScreen}
      />
      <Stack.Screen
        name="Class8SocialScience"
        component={Class8SocialScienceScreen}
      />
      <Stack.Screen
        name="Class9SocialScience"
        component={Class9SocialScienceScreen}
      />
      <Stack.Screen
        name="Class10SocialScience"
        component={Class10SocialScienceScreen}
      />
      <Stack.Screen name="Class10English" component={Class10EnglishScreen} />
      <Stack.Screen name="Class9English" component={Class9EnglishScreen} />
      <Stack.Screen name="Class8English" component={Class8EnglishScreen} />
      <Stack.Screen name="Class8Urdu" component={Class8UrduScreen} />
      <Stack.Screen name="Class9Urdu" component={Class9UrduScreen} />
      <Stack.Screen name="Class10Urdu" component={Class10UrduScreen} />
      <Stack.Screen name="ScienceTopics" component={ScienceTopicsScreen} />

      <Stack.Screen name="ChapterList" component={ChapterListScreen} />
      <Stack.Screen name="Solution" component={SolutionScreen} />
      <Stack.Screen name="Quiz" component={QuizScreen} />
      <Stack.Screen name="Mistakes" component={MistakeBookScreen} />
      <Stack.Screen name="Exam" component={ExamScreen} />
      <Stack.Screen name="Bookmarks" component={BookmarksScreen} />
      <Stack.Screen name="Search" component={SearchScreen} />
      <Stack.Screen name="Progress" component={ProgressScreen} />
      <Stack.Screen name="QuickNotes" component={QuickNotesScreen} />
      <Stack.Screen
        name="NoteEditor"
        component={NoteEditorScreen}
        options={{
          presentation: "modal",
          animation: "slide_from_bottom",
        }}
      />
      <Stack.Screen name="NewsEvents" component={NewsEventsScreen} />
      <Stack.Screen name="AboutEducator" component={AboutEducatorScreen} />
      <Stack.Screen name="GlobalPYQ" component={GlobalPYQScreen} />
    </Stack.Navigator>
  );
}
