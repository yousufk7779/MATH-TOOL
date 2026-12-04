import React, { memo } from "react";
import { useMenuGrid } from "@/hooks/useMenuGrid";
import { StyleSheet, View, ScrollView, ActivityIndicator } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { ScreenWrapper } from "@/components/ScreenWrapper";
import { ColorButton } from "@/components/ColorButton";
import { Spacing } from "@/constants/theme";
import { RootStackParamList } from "@/navigation/RootStackNavigator";
import { useUrduFonts } from "@/utils/urduFont";

type Class8UrduScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Class8Urdu"
>;

// Class 8 Urdu (JKBOSE — بہارستانِ اردو، اُردو کی آٹھویں کتاب). Same layout as Class9UrduScreen, with the
// two sections of the book (نثر / نظم); titles in Urdu (Nastaliq), loaded on demand.
const CATEGORIES: { topic: string; title: string; icon: string; colors: string[] }[] = [
  { topic: "Prose", title: "حصۂ نثر", icon: "📖", colors: ["#EC008C", "#FC6767"] },
  { topic: "Nazms", title: "حصۂ نظم", icon: "✒️", colors: ["#F39C12", "#D35400"] },
];

function Class8UrduScreen() {
  // landscape: menu buttons side by side
  const grid = useMenuGrid(2, true);
  const navigation = useNavigation<Class8UrduScreenNavigationProp>();
  const fontsReady = useUrduFonts(true);

  return (
    <ScreenWrapper showBackButton urdu homeRoute="Class8">
      {!fontsReady ? (
        <View style={styles.loading}>
          <ActivityIndicator size="large" color="#FFFFFF" />
        </View>
      ) : (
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
                  urdu
                  testID={`button-c8-urdu-${c.topic.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                  title={c.title}
                  icon={c.icon}
                  colors={c.colors}
                  onPress={() =>
                    navigation.navigate("ChapterList", {
                      subject: "Class 8 Urdu",
                      topic: c.topic,
                      className: "Class 8",
                    })
                  }
                />
              </View>
            ))}
          </View>
        </ScrollView>
      )}
    </ScreenWrapper>
  );
}

export default memo(Class8UrduScreen);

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
  loading: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
});
