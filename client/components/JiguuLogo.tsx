import React, { memo, useMemo } from "react";
import { StyleSheet, View, Image, Text } from "react-native";
import { useRoute } from "@react-navigation/native";

import { JiguuColors, Typography } from "@/constants/theme";

const jiguuLogoImage = require("../../assets/images/jiguu-logo.png");

interface JiguuLogoProps {
  showSubtitle?: boolean;
  size?: "small" | "medium" | "large";
  /** Optional fixed pink subtitle text (e.g. "Study Smarter"); by default it follows the current class. */
  subtitleSuffix?: string;
}

export const JiguuLogo = memo(function JiguuLogo({
  showSubtitle = false,
  size = "medium",
  subtitleSuffix: fixedSuffix,
}: JiguuLogoProps) {
  const isSmall = size === "small";
  const isMedium = size === "medium";
  const route = useRoute();

  const { logoWidth, logoHeight } = useMemo(
    () => ({
      logoWidth: size === "small" ? 140 : size === "medium" ? 200 : 250,
      logoHeight: size === "small" ? 38 : size === "medium" ? 60 : 75,
    }),
    [size],
  );

  let subtitleSuffix = "Class 10";
  const params = route.params as any;
  // "Class 11 Science" (Daily Challenge stream) -> "Class 11"
  const cls =
    typeof params?.className === "string"
      ? (params.className.match(/^Class \d+/) || [])[0]
      : undefined;

  const isClass12 =
    route.name.startsWith("Class12") ||
    cls === "Class 12" ||
    (typeof params?.subject === "string" &&
      params.subject.includes("Class 12")) ||
    (typeof params?.chapterId === "string" &&
      (params.chapterId.startsWith("c12-") || params.chapterId.includes("-c12-")));

  const isClass11 =
    route.name.startsWith("Class11") ||
    cls === "Class 11" ||
    (typeof params?.subject === "string" &&
      params.subject.includes("Class 11")) ||
    (typeof params?.chapterId === "string" &&
      (params.chapterId.startsWith("c11-") || params.chapterId.includes("-c11-")));

  const isClass9 =
    route.name.startsWith("Class9") || // Class9, Class9English, Class9SocialScience, Class9Urdu
    cls === "Class 9" ||
    (typeof params?.subject === "string" &&
      params.subject.includes("Class 9")) ||
    (typeof params?.chapterId === "string" &&
      (params.chapterId.startsWith("c9-") || params.chapterId.includes("-c9-")));

  const isClass8 =
    route.name === "Class8" ||
    route.name === "Class8SocialScience" ||
    route.name === "Class8English" ||
    route.name === "Class8Urdu" ||
    cls === "Class 8" ||
    (typeof params?.subject === "string" &&
      params.subject.includes("Class 8")) ||
    (typeof params?.chapterId === "string" &&
      (params.chapterId.startsWith("c8-") || params.chapterId.includes("-c8-")));

  const isClass7 =
    route.name === "Class7" ||
    route.name === "Class7SocialScience" ||
    route.name === "Class7English" ||
    route.name === "Class7Urdu" ||
    cls === "Class 7" ||
    (typeof params?.subject === "string" &&
      params.subject.includes("Class 7")) ||
    (typeof params?.chapterId === "string" &&
      params.chapterId.startsWith("c7-"));

  // the first screen, and Search opened from it (no class chosen)
  const isClassSelector =
    route.name === "ClassSelector" || (route.name === "Search" && !params?.className);

  if (isClass12) subtitleSuffix = "Class 12";
  else if (isClass11) subtitleSuffix = "Class 11";
  else if (isClass9) subtitleSuffix = "Class 9";
  else if (isClass8) subtitleSuffix = "Class 8";
  else if (isClass7) subtitleSuffix = "Class 7";
  else if (isClassSelector) subtitleSuffix = "Study Smarter";
  if (fixedSuffix) subtitleSuffix = fixedSuffix;

  const subtitleTextStyle = useMemo(
    () => [styles.subtitleText, styles.subtitleTitleMatch],
    [],
  );

  const suffixStyle = useMemo(
    () => [styles.subtitleSuffixText, { color: "#e64da8" }],
    [],
  );

  return (
    <View style={styles.container}>
      <Image
        source={jiguuLogoImage}
        style={[styles.logo, { width: logoWidth, height: logoHeight }]}
        resizeMode="contain"
      />
      {showSubtitle ? (
        <View
          style={[
            styles.subtitleWrapper,
            isMedium && styles.subtitleWrapperMedium,
            isSmall && styles.subtitleWrapperSmall,
          ]}
        >
          <Text
            style={[
              subtitleTextStyle,
              isSmall && styles.subtitleTextSmall,
            ]}
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.8}
            maxFontSizeMultiplier={1.15}
          >
            Learn Smart <Text style={[styles.dot, isSmall && styles.dotSmall]} maxFontSizeMultiplier={1.15}>.</Text>{" "}
            <Text style={[suffixStyle, isSmall && styles.subtitleTextSmall]} maxFontSizeMultiplier={1.15}>
              {subtitleSuffix}
            </Text>
          </Text>
        </View>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
  },
  logo: {
    marginBottom: 0,
    paddingBottom: 0,
  },
  subtitleWrapper: {
    height: 32,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    marginTop: -18,
    paddingHorizontal: 20,
  },
  // medium logo has less transparent space below the artwork (15.6 px vs 19.6 px), so pull up proportionally
  subtitleWrapperMedium: {
    marginTop: -14,
  },
  subtitleWrapperSmall: {
    height: 18,
    marginTop: -13,
  },
  subtitleText: {
    width: "100%",
    textAlign: "center",
    fontSize: 14,
    fontFamily: "NotoSans_400Regular",
    color: "#E0E0E0",
    letterSpacing: 1,
    includeFontPadding: false,
    lineHeight: 22,
  },
  subtitleTextSmall: {
    fontSize: 12.5,
    lineHeight: 16,
  },
  subtitleSuffixText: {
    color: JiguuColors.accent2,
    fontFamily: "NotoSans_400Regular",
    includeFontPadding: false,
    lineHeight: 22,
  },
  subtitleTitleMatch: {
    fontSize: 16,
    color: "#FFFFFF",
    letterSpacing: 0.5,
    includeFontPadding: false,
    lineHeight: 22,
  },
  dot: {
    fontSize: 22,
    color: "#FFFFFF",
    position: "relative",
    top: -1,
  },
  dotSmall: {
    fontSize: 15,
  },
});
