import React, { memo } from "react";
import { useMenuGrid } from "@/hooks/useMenuGrid";
import { StyleSheet, View, ScrollView } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";


import { ScreenWrapper } from "@/components/ScreenWrapper";
import { ColorButton } from "@/components/ColorButton";
import { ImportantButton } from "@/components/ImportantButton";
import { JiguuColors, Spacing } from "@/constants/theme";
import { RootStackParamList } from "@/navigation/RootStackNavigator";
import { C7_URDU_TOPIC } from "@/data/c7Urdu";

type Class7ScreenNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "Class7"
>;

function Class7Screen() {
  // landscape: menu buttons side by side
  const grid = useMenuGrid(3);
  const navigation = useNavigation<Class7ScreenNavigationProp>();

  return (
    <ScreenWrapper showBackButton hideHomeButton search="Class 7">
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.centerWrapper}>

          <View style={[styles.buttonsContainer, grid.container]}>
            <View style={[styles.buttonWrapper, grid.cell]}>
              <ColorButton
                testID="button-english"
                title="ENGLISH"
                icon="📝"
                colors={["#00B09B", "#96C93D"]}
                onPress={() => navigation.navigate("Class7English")}
              />
            </View>

            <View style={[styles.buttonWrapper, grid.cell]}>
              <ColorButton
                testID="button-math"
                title="MATHEMATICS"
                icon="📘"
                colors={JiguuColors.gradients.pink}
                onPress={() =>
                  navigation.navigate("ChapterList", {
                    subject: "Class 7",
                    topic: "Mathematics",
                  })
                }
              />
            </View>

            <View style={[styles.buttonWrapper, grid.cell]}>
              <ColorButton
                testID="button-urdu"
                title="URDU"
                icon="📚"
                colors={["#43CEA2", "#185A9D"]}
                // every lesson and poem on one screen, in the book's serial order
                onPress={() =>
                  navigation.navigate("ChapterList", {
                    subject: "Class 7 Urdu",
                    topic: C7_URDU_TOPIC,
                    className: "Class 7",
                  })
                }
              />
            </View>

            <View style={[styles.buttonWrapper, grid.cell]}>
              <ColorButton
                testID="button-science"
                title="SCIENCE"
                icon="🔬"
                colors={JiguuColors.gradients.purple}
                onPress={() =>
                  navigation.navigate("ChapterList", {
                    subject: "Class 7 Science",
                    topic: "Science",
                  })
                }
              />
            </View>

            <View style={[styles.buttonWrapper, grid.cell]}>
              <ColorButton
                testID="button-social-science"
                title="SOCIAL SCIENCE"
                icon="📜"
                colors={JiguuColors.gradients.deepOrange}
                onPress={() => navigation.navigate("Class7SocialScience")}
              />
            </View>

            <View style={[styles.buttonWrapper, grid.cell]}>
              <ColorButton
                testID="button-quiz"
                title="START QUIZ"
                icon="🎯"
                colors={JiguuColors.gradients.brightBlue}
                onPress={() =>
                  navigation.navigate("Quiz", { className: "Class 7" })
                }
              />
            </View>

            <View style={[styles.buttonWrapper, grid.cell]}>
              <ImportantButton className="Class 7" />
            </View>
          </View>
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}

export default memo(Class7Screen);

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.md,
    flexGrow: 1,
    justifyContent: "center",
  },
  centerWrapper: {
    width: "100%",
    justifyContent: "center",
  },
  headerContainer: {
    alignItems: "center",
    marginBottom: Spacing.xl,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  // flexShrink 0 + a small side buffer stop Android from dropping the last word ("Class" / "Subject")
  titleWhite: {
    color: "#FFFFFF",
    fontSize: 15,
    fontFamily: "NotoSans_600SemiBold",
    letterSpacing: 0.5,
    flexShrink: 0,
    paddingHorizontal: 4,
  },
  decorationContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 8,
    gap: 4,
  },
  decLine: {
    width: 32,
    height: 1.5,
    borderRadius: 1,
  },
  decDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  buttonsContainer: {
    gap: Spacing.lg,
  },
  buttonWrapper: {
    width: "100%",
  },
});
