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

type Class10UrduScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Class10Urdu"
>;

// Class 10 Urdu (JKBOSE — بہارستانِ اردو، دسویں جماعت). Same layout as Class9UrduScreen, with the
// sections of the book's contents page (حصۂ نثر، غزلیات، قصیدہ/نعت/مرثیہ، نظم/رباعیات/قطعہ) plus the
// syllabus-built قواعد اور تخلیقی کام; titles in Urdu (Nastaliq), loaded on demand.
const CATEGORIES: { topic: string; title: string; icon: string; colors: string[] }[] = [
  { topic: "Prose", title: "حصۂ نثر", icon: "📖", colors: ["#EC008C", "#FC6767"] },
  { topic: "Ghazals", title: "غزلیات", icon: "🌹", colors: ["#00C6FF", "#0072FF"] },
  { topic: "Qasida, Naat & Marsiya", title: "قصیدہ، نعت اور مرثیہ", icon: "🕌", colors: ["#00B09B", "#96C93D"] },
  { topic: "Nazms, Rubaiyat & Qita", title: "نظمیں، رباعیات اور قطعہ", icon: "✒️", colors: ["#F39C12", "#D35400"] },
  { topic: "Grammar & Writing", title: "قواعد اور تخلیقی کام", icon: "✍️", colors: ["#E040FB", "#7B1FA2"] },
];

function Class10UrduScreen() {
  // landscape: menu buttons side by side
  const grid = useMenuGrid(2, true);
  const navigation = useNavigation<Class10UrduScreenNavigationProp>();
  const fontsReady = useUrduFonts(true);

  return (
    <ScreenWrapper showBackButton urdu homeRoute="Home">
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
                  testID={`button-c10-urdu-${c.topic.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                  title={c.title}
                  icon={c.icon}
                  colors={c.colors}
                  onPress={() =>
                    navigation.navigate("ChapterList", {
                      subject: "Class 10 Urdu",
                      topic: c.topic,
                      className: "Class 10",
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

export default memo(Class10UrduScreen);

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
