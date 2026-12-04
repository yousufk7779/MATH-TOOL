import { useMemo } from "react";
import type { ViewStyle } from "react-native";

import { useIsLandscape } from "@/hooks/useIsLandscape";

/**
 * Menu buttons in landscape: side by side in columns (2, or 3 for menus of five or more) instead of one
 * full-width button per row, so a whole menu fits the short screen. In portrait both styles are empty
 * and the menu stays one centred column.
 *
 * Use: <View style={[styles.buttonsContainer, grid.container]}> and each button's
 * <View style={[styles.buttonWrapper, grid.cell]}>. The container keeps its own `gap`.
 */
export function useMenuGrid(
  columns: 2 | 3 = 2,
  /** Urdu menus: first button on the right, rows read right to left */
  rtl = false,
): {
  container: ViewStyle | null;
  cell: ViewStyle | null;
} {
  const land = useIsLandscape();
  return useMemo(
    () =>
      land
        ? {
            container: {
              flexDirection: rtl ? "row-reverse" : "row",
              flexWrap: "wrap",
              justifyContent: "center",
              // tighter rows, so three rows of buttons fit a 360-high landscape screen
              rowGap: 10,
              columnGap: 12,
            },
            // a little under 1/2 or 1/3, so the gap between columns always fits (even on 640-wide phones)
            cell: { width: columns === 3 ? "31.5%" : "48%" },
          }
        : { container: null, cell: null },
    [land, columns, rtl],
  );
}
