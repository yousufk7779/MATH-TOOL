/**
 * The one link between the old screens and the new design: ScreenWrapper looks for a frame here.
 * Only the new design's navigator provides one; the old design never does, so it is unchanged.
 */
import { ComponentType, ReactNode, createContext, useContext } from "react";

export interface FrameProps {
  children: ReactNode;
  showBackButton?: boolean;
  title?: string;
  titleColor?: string;
  confirmLeave?: (proceed: () => void) => void;
  urdu?: boolean;
  search?: string;
  fontSize?: boolean;
  focusLandscape?: boolean;
}

export const NewFrameContext = createContext<ComponentType<FrameProps> | null>(
  null,
);

/** true inside the new design (old screens use it to hide their own page title, recolour purple) */
export const useInNewDesign = () => useContext(NewFrameContext) !== null;
