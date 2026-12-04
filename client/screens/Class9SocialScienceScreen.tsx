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

function Class9SocialScienceScreen() {
  // landscape: menu buttons side by side
  const grid = useMenuGrid();
  const navigation = useNavigation<NavigationProp>();
  const route =
    useRoute<RouteProp<RootStackParamList, "Class9SocialScience">>();
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;

  const className = "Class 9";
  const subjectName = "Class 9 Social Science";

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
              testID="button-history"
              title="HISTORY"
              icon="🏰"
              colors={JiguuColors.gradients.deepOrange}
              onPress={() =>
                navigation.navigate("ChapterList", {
                  subject: subjectName,
                  topic: "History",
                  className: className,
                })
              }
            />
          </View>

          <View style={[styles.buttonWrapper, grid.cell]}>
            <ColorButton
              testID="button-geography"
              title="GEOGRAPHY"
              icon="🌍"
              colors={JiguuColors.gradients.green}
              onPress={() =>
                navigation.navigate("ChapterList", {
                  subject: subjectName,
                  topic: "Geography",
                  className: className,
                })
              }
            />
          </View>

          <View style={[styles.buttonWrapper, grid.cell]}>
            <ColorButton
              testID="button-civics"
              title="POLITICAL SCIENCE"
              icon="⚖️"
              colors={JiguuColors.gradients.purple}
              onPress={() =>
                navigation.navigate("ChapterList", {
                  subject: subjectName,
                  topic: "Civics",
                  className: className,
                })
              }
            />
          </View>

          <View style={[styles.buttonWrapper, grid.cell]}>
            <ColorButton
              testID="button-economics"
              title="ECONOMICS"
              icon="💰"
              colors={JiguuColors.gradients.gold}
              onPress={() =>
                navigation.navigate("ChapterList", {
                  subject: subjectName,
                  topic: "Economics",
                  className: className,
                })
              }
            />
          </View>
        </View>
      </ScrollView>
    </ScreenWrapper>
  );
}

export default memo(Class9SocialScienceScreen);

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
    gap: Spacing.lg,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
    marginTop: -48,
  },
  buttonWrapper: {
    width: "100%",
  },
});
