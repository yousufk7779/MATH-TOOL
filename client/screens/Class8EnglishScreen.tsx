import React, { memo } from "react";
import { useMenuGrid } from "@/hooks/useMenuGrid";
import { StyleSheet, View, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { ScreenWrapper } from "@/components/ScreenWrapper";
import { ColorButton } from "@/components/ColorButton";
import { Spacing } from "@/constants/theme";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type Class8EnglishScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Class8English"
>;

// Class 8 English (JKBOSE). Same layout as Class9EnglishScreen, with the four parts of the question bank.
const CATEGORIES: { topic: string; title: string; icon: string; colors: string[] }[] = [
  { topic: "Prose", title: "PROSE", icon: "📖", colors: ["#EC008C", "#FC6767"] },
  { topic: "Poetry", title: "POETRY", icon: "✒️", colors: ["#00C6FF", "#0072FF"] },
  { topic: "Short Stories", title: "SHORT STORIES", icon: "📚", colors: ["#F39C12", "#D35400"] },
  { topic: "Play", title: "PLAY", icon: "🎭", colors: ["#00B09B", "#96C93D"] },
];

function Class8EnglishScreen() {
  // landscape: menu buttons side by side
  const grid = useMenuGrid();
  const navigation = useNavigation<Class8EnglishScreenNavigationProp>();

  return (
    <ScreenWrapper showBackButton homeRoute="Class8">
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.buttonsContainer, grid.container]}>
          {CATEGORIES.map((c) => (
            <View key={c.topic} style={[styles.buttonWrapper, grid.cell]}>
              <ColorButton
                centerLabel
                testID={`button-c8-eng-${c.topic.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                title={c.title}
                icon={c.icon}
                colors={c.colors}
                onPress={() =>
                  navigation.navigate("ChapterList", {
                    subject: "Class 8 English",
                    topic: c.topic,
                    className: "Class 8",
                  })
                }
              />
            </View>
          ))}
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}

export default memo(Class8EnglishScreen);

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.xl,
    flexGrow: 1,
    justifyContent: "center",
  },
  buttonsContainer: {
    gap: Spacing.xl,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
  },
  buttonWrapper: {
    width: "100%",
  },
});
