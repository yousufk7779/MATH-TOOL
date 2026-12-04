import React, { memo } from "react";
import { useMenuGrid } from "@/hooks/useMenuGrid";
import {
  StyleSheet,
  View,
  ScrollView,
  useWindowDimensions,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { ScreenWrapper } from "@/components/ScreenWrapper";
import { ColorButton } from "@/components/ColorButton";
import { DailyChallengeCard } from "@/components/DailyChallengeCard";
import { followClass } from "@/utils/daily-challenge";
import { JiguuColors, Spacing } from "@/constants/theme";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type ClassSelectorNavigationProp = NativeStackNavigationProp<
  RootStackParamList,
  "ClassSelector"
>;

function ClassSelectorScreen() {
  // landscape: menu buttons side by side
  const grid = useMenuGrid(3);
  const navigation = useNavigation<ClassSelectorNavigationProp>();
  // short screens (old 16:9 phones): a slimmer Daily Challenge card and tighter gaps keep all six classes in view
  const compact = useWindowDimensions().height < 720;
  // the Daily Challenge card follows the class the student opens
  const openClass = (cls: string, route: keyof RootStackParamList) => {
    followClass(cls);
    navigation.navigate(route as any);
  };

  return (
    <ScreenWrapper search="All">
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[styles.content, styles.centeredContent]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.dailyWrap, compact && styles.dailyWrapCompact]}>
          <DailyChallengeCard
            compact={compact}
            onStart={(cls) =>
              navigation.navigate("Quiz", { daily: true, className: cls })
            }
          />
        </View>

        <View
          style={[styles.buttonsContainer, compact && styles.buttonsCompact, grid.container]}
        >
          <View style={[styles.buttonWrapper, grid.cell]}>
            <ColorButton
              testID="button-class-12"
              title="Class 12"
              colors={["#ec008c", "#fc6767"]}
              onPress={() => openClass("Class 12", "Class12")}
            />
          </View>

          <View style={[styles.buttonWrapper, grid.cell]}>
            <ColorButton
              testID="button-class-11"
              title="Class 11"
              colors={["#00C6FF", "#0072FF"]}
              onPress={() => openClass("Class 11", "Class11")}
            />
          </View>

          <View style={[styles.buttonWrapper, grid.cell]}>
            <ColorButton
              testID="button-class-10"
              title="Class 10"
              colors={["#F39C12", "#D35400"]}
              onPress={() => openClass("Class 10", "Home")}
            />
          </View>

          <View style={[styles.buttonWrapper, grid.cell]}>
            <ColorButton
              testID="button-class-9"
              title="Class 9"
              colors={["#00b09b", "#96c93d"]}
              onPress={() => openClass("Class 9", "Class9")}
            />
          </View>

          <View style={[styles.buttonWrapper, grid.cell]}>
            <ColorButton
              testID="button-class-8"
              title="Class 8"
              colors={["#FF8A65", "#FF3D00"]}
              onPress={() => openClass("Class 8", "Class8")}
            />
          </View>

          <View style={[styles.buttonWrapper, grid.cell]}>
            <ColorButton
              testID="button-class-7"
              title="Class 7"
              colors={["#E040FB", "#7B1FA2"]}
              onPress={() => openClass("Class 7", "Class7")}
            />
          </View>
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}

export default memo(ClassSelectorScreen);

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.sm,
    paddingBottom: Spacing.xl,
    flexGrow: 1,
  },
  centeredContent: {
    justifyContent: "center",
  },
  headerContainer: {
    alignItems: "center",
    marginBottom: Spacing.lg,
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
  dailyWrap: {
    marginBottom: Spacing.xl,
  },
  dailyWrapCompact: {
    marginBottom: Spacing.md,
  },
  buttonsCompact: {
    gap: Spacing.md,
  },
  buttonsContainer: {
    gap: Spacing.lg,
  },
  buttonWrapper: {
    width: "100%",
  },
});
