import { useWindowDimensions } from "react-native";

/** True while the phone is turned sideways (wider than tall); updates on rotation */
export function useIsLandscape(): boolean {
  const { width, height } = useWindowDimensions();
  return width > height;
}
