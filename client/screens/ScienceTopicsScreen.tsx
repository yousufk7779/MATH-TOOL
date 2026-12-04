import React, { memo } from "react";
import { useMenuGrid } from "@/hooks/useMenuGrid";
import {
  StyleSheet,
  View,
  ScrollView,
  useWindowDimensions,
} from "react-native";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { ScreenWrapper } from "@/components/ScreenWrapper";
import { ColorButton } from "@/components/ColorButton";
import { JiguuColors, Spacing } from "@/constants/theme";
import { RootStackParamList } from "@/navigation/RootStackNavigator";
import { getHomeRoute } from "@/utils/navigation-utils";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

function ScienceTopicsScreen() {
  // landscape: menu buttons side by side
  const grid = useMenuGrid();
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProp<RootStackParamList, "ScienceTopics">>();
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;

  const className = route.params?.className;
  const subjectName = className ? `${className} Science` : "Science";

  const homeRoute = getHomeRoute(className);

  return (
    <ScreenWrapper showBackButton homeRoute={homeRoute}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.buttonsContainer, grid.container]}>
          <View style={[styles.buttonWrapper, grid.cell]}>
            <ColorButton
              testID="button-physics"
              title="PHYSICS"
              colors={JiguuColors.gradients.deepOrange}
              onPress={() =>
                navigation.navigate("ChapterList", {
                  subject: subjectName,
                  topic: "Physics",
                })
              }
            />
          </View>

          <View style={[styles.buttonWrapper, grid.cell]}>
            <ColorButton
              testID="button-chemistry"
              title="CHEMISTRY"
              colors={JiguuColors.gradients.purple}
              onPress={() =>
                navigation.navigate("ChapterList", {
                  subject: subjectName,
                  topic: "Chemistry",
                })
              }
            />
          </View>

          <View style={[styles.buttonWrapper, grid.cell]}>
            <ColorButton
              testID="button-biology"
              title="LIFE SCIENCE"
              colors={JiguuColors.gradients.green}
              onPress={() =>
                navigation.navigate("ChapterList", {
                  subject: subjectName,
                  topic: "Biology",
                })
              }
            />
          </View>
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}

export default memo(ScienceTopicsScreen);

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.xl,
    paddingTop: 0,
    paddingBottom: Spacing.xl,
    flexGrow: 1,
    justifyContent: "center",
  },
  buttonsContainer: {
    gap: Spacing.xl,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    marginTop: -56,
  },
  buttonWrapper: {
    width: "100%",
  },
});
