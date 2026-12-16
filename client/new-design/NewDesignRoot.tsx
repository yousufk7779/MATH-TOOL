/**
 * NEW DESIGN (Chinar-style trial) root: its own navigator with the SAME route names as the old one,
 * so every reused old screen (chapter pages, Quiz, Exam, Progress, Mistakes, Bookmarks, About …)
 * works exactly as before. New screens replace only the menus; old screens get the new frame through
 * ScreenWrapper (frameContext.ts).
 *
 * To remove the trial: delete client/new-design/ and the small hooks marked "NEW DESIGN" in
 * App.tsx, ScreenWrapper.tsx, AboutEducatorScreen.tsx and QuizScreen.tsx.
 */
import React from "react";
import { DefaultTheme, NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { StatusBar } from "expo-status-bar";

// reused old screens
import SolutionScreen from "@/screens/SolutionScreen";
import MistakeBookScreen from "@/screens/MistakeBookScreen";
import ExamScreen from "@/screens/ExamScreen";
import BookmarksScreen from "@/screens/BookmarksScreen";
import SearchScreen from "@/screens/SearchScreen";
import ProgressScreen from "@/screens/ProgressScreen";
import QuickNotesScreen from "@/screens/QuickNotesScreen";
import NoteEditorScreen from "@/screens/NoteEditorScreen";
import NewsEventsScreen from "@/screens/NewsEventsScreen";
import AboutEducatorScreen from "@/screens/AboutEducatorScreen";
import { GlobalPYQScreen } from "@/screens/GlobalPYQScreen";
import Class12ScienceScreen from "@/screens/Class12ScienceScreen";
import Class12BiologyScreen from "@/screens/Class12BiologyScreen";
import Class11ScienceScreen from "@/screens/Class11ScienceScreen";
import Class11BiologyScreen from "@/screens/Class11BiologyScreen";

// new screens
import NewHomeScreen from "@/new-design/screens/HomeScreen";
import NewClassScreen from "@/new-design/screens/ClassScreen";
import PanelsScreen from "@/new-design/screens/PanelsScreen";
import ChapterTilesScreen from "@/new-design/screens/ChapterTilesScreen";
import QuizRoute from "@/new-design/screens/QuizRoute";
import ProfileScreen from "@/new-design/screens/ProfileScreen";

import { Frame } from "@/new-design/Frame";
import { NewFrameContext } from "@/new-design/frameContext";
import { navRef } from "@/new-design/nav";
import { SideMenuProvider } from "@/new-design/SideMenu";
import { READING_BG } from "@/new-design/theme";
import { usePalette } from "@/new-design/ui";

const Stack = createNativeStackNavigator<any>();

const PANEL_ROUTES = [
  "Class7English",
  "Class8English",
  "Class9English",
  "Class10English",
  "Class11English",
  "Class12English",
  "Class7SocialScience",
  "Class8SocialScience",
  "Class9SocialScience",
  "Class10SocialScience",
  "Class8Urdu",
  "Class9Urdu",
  "Class10Urdu",
  "ScienceTopics",
];
const CLASS_ROUTES = [
  "Home",
  "Class7",
  "Class8",
  "Class9",
  "Class11",
  "Class12",
];

export default function NewDesignRoot() {
  const p = usePalette();
  const navTheme = {
    ...DefaultTheme,
    colors: { ...DefaultTheme.colors, background: p.bg, card: p.bg },
  };
  return (
    <NewFrameContext.Provider value={Frame}>
      <NavigationContainer ref={navRef} theme={navTheme}>
        <SideMenuProvider>
          <Stack.Navigator
            screenOptions={{
              headerShown: false,
              animation: "none",
              contentStyle: { backgroundColor: READING_BG },
            }}
          >
            <Stack.Screen name="ClassSelector" component={NewHomeScreen} />
            {CLASS_ROUTES.map((r) => (
              <Stack.Screen key={r} name={r} component={NewClassScreen} />
            ))}
            {PANEL_ROUTES.map((r) => (
              <Stack.Screen key={r} name={r} component={PanelsScreen} />
            ))}
            <Stack.Screen name="ChapterList" component={ChapterTilesScreen} />
            <Stack.Screen name="Quiz" component={QuizRoute} />
            <Stack.Screen name="Profile" component={ProfileScreen} />

            <Stack.Screen name="Solution" component={SolutionScreen} />
            <Stack.Screen name="Mistakes" component={MistakeBookScreen} />
            <Stack.Screen name="Exam" component={ExamScreen} />
            <Stack.Screen name="Bookmarks" component={BookmarksScreen} />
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
            <Stack.Screen
              name="AboutEducator"
              component={AboutEducatorScreen}
            />
            <Stack.Screen name="GlobalPYQ" component={GlobalPYQScreen} />
            {/* not reached from the new menus; kept so any old link still opens */}
            <Stack.Screen
              name="Class12Science"
              component={Class12ScienceScreen}
            />
            <Stack.Screen
              name="Class12Biology"
              component={Class12BiologyScreen}
            />
            <Stack.Screen
              name="Class11Science"
              component={Class11ScienceScreen}
            />
            <Stack.Screen
              name="Class11Biology"
              component={Class11BiologyScreen}
            />
            {/* the existing Search, shown as a centred pop-up over the current screen */}
            <Stack.Screen
              name="Search"
              component={SearchScreen}
              options={{
                presentation: "transparentModal",
                animation: "fade",
                contentStyle: { backgroundColor: "transparent" },
              }}
            />
          </Stack.Navigator>
        </SideMenuProvider>
      </NavigationContainer>
      <StatusBar style={p.mode === "dark" ? "light" : "dark"} />
    </NewFrameContext.Provider>
  );
}
