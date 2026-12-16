import { memo, useContext, useMemo } from "react";
import { Text, type TextProps } from "react-native";

import { useTheme } from "@/hooks/useTheme";
import { Typography } from "@/constants/theme";
// NEW DESIGN trial: in its light theme, reused screens get dark text by default
import { LIGHT_TEXT, NdLightContext } from "@/new-design/lightStyles";

export type ThemedTextProps = TextProps & {
  lightColor?: string;
  darkColor?: string;
  type?: "h1" | "h2" | "h3" | "h4" | "body" | "small" | "link";
};

export const ThemedText = memo(function ThemedText({
  style,
  lightColor,
  darkColor,
  type = "body",
  ...rest
}: ThemedTextProps) {
  const { theme, isDark } = useTheme();
  const ndLight = useContext(NdLightContext);

  const color = useMemo(() => {
    if (isDark && darkColor) {
      return darkColor;
    }
    if (!isDark && lightColor) {
      return lightColor;
    }
    if (type === "link") {
      return theme.link;
    }
    return ndLight ? LIGHT_TEXT : theme.text;
  }, [isDark, darkColor, lightColor, type, theme.link, theme.text, ndLight]);

  const typeStyle = useMemo(() => {
    switch (type) {
      case "h1":
        return Typography.h1;
      case "h2":
        return Typography.h2;
      case "h3":
        return Typography.h3;
      case "h4":
        return Typography.h4;
      case "body":
        return Typography.body;
      case "small":
        return Typography.small;
      case "link":
        return Typography.link;
      default:
        return Typography.body;
    }
  }, [type]);

  const effectiveMaxFontSizeMultiplier = useMemo(() => {
    if (rest.maxFontSizeMultiplier !== undefined) {
      return rest.maxFontSizeMultiplier;
    }
    switch (type) {
      case "h1":
      case "h2":
        return 1.15;
      case "h3":
      case "h4":
        return 1.2;
      case "small":
      case "body":
      case "link":
      default:
        return 1.25;
    }
  }, [rest.maxFontSizeMultiplier, type]);

  return (
    <Text
      style={[{ color }, typeStyle, style]}
      maxFontSizeMultiplier={effectiveMaxFontSizeMultiplier}
      {...rest}
    />
  );
});
