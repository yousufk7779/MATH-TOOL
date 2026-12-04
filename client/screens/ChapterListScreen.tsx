import React, { memo, useCallback } from "react";
import { StyleSheet, FlatList, View, ActivityIndicator } from "react-native";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";

import { ScreenWrapper } from "@/components/ScreenWrapper";
import { ChapterCard } from "@/components/ChapterCard";
import { ColorButton } from "@/components/ColorButton";
import { ThemedText } from "@/components/ThemedText";
import { EmptyState } from "@/components/EmptyState";
import { JiguuColors, Spacing, Typography } from "@/constants/theme";
import { RootStackParamList } from "@/navigation/RootStackNavigator";
import {
  class10Chapters,
  Chapter,
  otherSubjectsData,
  getChapterGradient,
} from "@/data/chapters";
import { getHomeRoute } from "@/utils/navigation-utils";
import { isUrduSubject, useUrduFonts } from "@/utils/urduFont";
import { useIsLandscape } from "@/hooks/useIsLandscape";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const Separator = memo(() => <View style={styles.separator} />);

// first chapters of Political Science Part A / Part B (a banner shows above them)
const BANNER_IDS = ["c12-pol-1", "c12-pol-8", "c11-pol-1", "c11-pol-11"];

function ChapterListScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RouteProp<RootStackParamList, "ChapterList">>();

  const subject = route.params?.subject || "Mathematics";
  // Urdu chapter lists: Nastaliq titles, right-to-left rows (font loaded on demand)
  const isUrdu = isUrduSubject(subject);
  const urduReady = useUrduFonts(isUrdu);
  const topic = route.params?.topic || "";
  const className =
    route.params?.className ||
    (subject.includes("Class") ? `Class ${subject.split(" ")[1]}` : "Class 10");

  let displayChapters: Chapter[] = [];
  if (subject === "Mathematics") {
    displayChapters = class10Chapters;
  } else if (
    subject &&
    topic &&
    otherSubjectsData[subject] &&
    otherSubjectsData[subject][topic]
  ) {
    displayChapters = otherSubjectsData[subject][topic];
  }

  // landscape: chapters in two columns (in reading order, 1 2 / 3 4 …; Urdu right to left), so more of the
  // list fits the short screen. Lists with Part A / Part B banners stay one column.
  const land = useIsLandscape();
  const hasBanners = displayChapters.some((c) => BANNER_IDS.includes(c.id));
  const cols = land && !hasBanners ? 2 : 1;

  const renderItem = useCallback(
    ({ item }: { item: Chapter }) => {
      const available = !item.locked;
      const chapterGradient = getChapterGradient(item.id);

      const isPolScience12PartA = item.id === "c12-pol-1";
      const isPolScience12PartB = item.id === "c12-pol-8";
      const isPolScience11PartA = item.id === "c11-pol-1";
      const isPolScience11PartB = item.id === "c11-pol-11";


      return (
        <View style={cols > 1 ? styles.cell : undefined}>
          {(isPolScience12PartA || isPolScience11PartA) && (
            <View style={styles.sectionBanner}>
              <View style={[styles.sectionBadge, styles.badgePartA]}>
                <ThemedText style={[styles.sectionBadgeText, styles.badgeTextPartA]}>
                  PART A
                </ThemedText>
              </View>
              <ThemedText style={styles.sectionBannerTitle}>
                {isPolScience11PartA
                  ? "Indian Constitution at Work"
                  : "Contemporary World Politics"}
              </ThemedText>
            </View>
          )}

          {(isPolScience12PartB || isPolScience11PartB) && (
            <View style={[styles.sectionBanner, styles.sectionBannerPartB]}>
              <View style={[styles.sectionBadge, styles.badgePartB]}>
                <ThemedText style={[styles.sectionBadgeText, styles.badgeTextPartB]}>
                  PART B
                </ThemedText>
              </View>
              <ThemedText style={styles.sectionBannerTitle}>
                {isPolScience11PartB
                  ? "Political Theory"
                  : "Politics in India since Independence"}
              </ThemedText>
            </View>
          )}

          <ChapterCard
            testID={`chapter-card-${item.id}`}
            number={item.number}
            name={item.name}
            colors={chapterGradient}
            centerLabel={subject.includes("English") || isUrdu}
            urdu={isUrdu}
            isAvailable={available}
            fill={cols > 1}
            onPress={() => {
              console.log("Chapter clicked:", item.id);
              navigation.navigate("Solution", {
                chapterId: item.id,
                chapterName: item.name,
                className: className,
              });
            }}
          />
        </View>
      );
    },
    [navigation, subject, className, cols],
  );

  const displayTopic =
    topic === "Civics" &&
    (className === "Class 10" || className === "Class 9")
      ? "Political Science"
      : topic;

  const renderEmptyState = useCallback(
    () => (
      <EmptyState
        title={displayTopic ? `${displayTopic} Chapters` : `${subject} Chapters`}
        message="Content for this subject is coming incredibly soon in beautiful JSON format!"
      />
    ),
    [subject, displayTopic],
  );

  const homeRoute = getHomeRoute(className);
  // English (and every subject built from now on): chapter buttons always sit in the true vertical
  // centre — equal top/bottom padding, centred whenever the list is shorter than the screen.
  const centerChapters = subject.includes("English") || isUrdu;

  return (
    <ScreenWrapper showBackButton urdu={isUrdu} homeRoute={homeRoute}>
      {isUrdu && !urduReady ? (
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
          <ActivityIndicator size="large" color="#FFFFFF" />
        </View>
      ) : (
      <FlatList
        key={cols}
        numColumns={cols}
        columnWrapperStyle={cols > 1 ? [styles.columnRow, isUrdu && styles.columnRowRtl] : undefined}
        data={displayChapters}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[
          styles.listContent,
          displayChapters.length === 0 ? styles.emptyContent : null,
          displayChapters.length > 0 && (centerChapters || displayChapters.length < 7)
            ? styles.centeredContent
            : null,
          centerChapters && displayChapters.length > 0 ? styles.centeredPadding : null,
        ]}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={Separator}
        ListEmptyComponent={renderEmptyState}
      />
      )}
    </ScreenWrapper>
  );
}

export default memo(ChapterListScreen);

const styles = StyleSheet.create({
  listContent: {
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing.lg,
    paddingBottom: 80,
    flexGrow: 1,
  },
  centeredContent: {
    justifyContent: "center",
  },
  // symmetric padding so a centred list is centred on screen, not pushed up by a deep bottom pad
  centeredPadding: {
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.xl,
  },
  emptyContent: {
    flex: 1,
    justifyContent: "center",
  },
  header: {
    marginBottom: Spacing.md,
  },

  separator: {
    height: Spacing.md,
  },
  columnRow: {
    justifyContent: "center",
    columnGap: Spacing.md,
  },
  columnRowRtl: {
    flexDirection: "row-reverse",
  },
  cell: {
    width: "48.5%",
  },
  sectionBanner: {
    backgroundColor: "rgba(15, 23, 42, 0.75)",
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.12)",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 14,
  },
  sectionBannerPartB: {
    marginTop: 22,
  },
  sectionBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 6,
    borderWidth: 1,
    marginBottom: 6,
  },
  badgePartA: {
    backgroundColor: "rgba(0, 198, 255, 0.15)",
    borderColor: "rgba(0, 198, 255, 0.5)",
  },
  badgePartB: {
    backgroundColor: "rgba(255, 109, 0, 0.15)",
    borderColor: "rgba(255, 109, 0, 0.5)",
  },
  sectionBadgeText: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 0.5,
  },
  badgeTextPartA: {
    color: "#00E5FF",
  },
  badgeTextPartB: {
    color: "#FFA000",
  },
  sectionBannerTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#FFFFFF",
    letterSpacing: 0.2,
  },
});
