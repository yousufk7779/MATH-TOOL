import React, { memo } from "react";
import { useMenuGrid } from "@/hooks/useMenuGrid";
import { StyleSheet, View, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { ScreenWrapper } from "@/components/ScreenWrapper";
import { ColorButton } from "@/components/ColorButton";
import { Spacing } from "@/constants/theme";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type Class7EnglishScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Class7English"
>;

// Class 7 English (JKBOSE): one button per book, each opening that book's own chapter list.
const BOOKS: { topic: string; title: string; icon: string; colors: string[] }[] = [
  { topic: "Melody", title: "MELODY", icon: "🎵", colors: ["#EC008C", "#FC6767"] },
  { topic: "Let's Read", title: "LET'S READ", icon: "📖", colors: ["#00C6FF", "#0072FF"] },
];

function Class7EnglishScreen() {
  // landscape: menu buttons side by side
  const grid = useMenuGrid();
  const navigation = useNavigation<Class7EnglishScreenNavigationProp>();

  return (
    <ScreenWrapper showBackButton homeRoute="Class7">
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.buttonsContainer, grid.container]}>
          {BOOKS.map((c) => (
            <View key={c.topic} style={[styles.buttonWrapper, grid.cell]}>
              <ColorButton
                centerLabel
                testID={`button-c7-eng-${c.topic.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                title={c.title}
                icon={c.icon}
                colors={c.colors}
                onPress={() =>
                  navigation.navigate("ChapterList", {
                    subject: "Class 7 English",
                    topic: c.topic,
                    className: "Class 7",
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

export default memo(Class7EnglishScreen);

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
