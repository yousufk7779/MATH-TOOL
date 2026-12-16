/**
 * NEW DESIGN navigation helpers. The new navigator keeps the old route names, so the reused old
 * screens (chapter pages, Quiz, Exam, Progress …) navigate exactly as before.
 */
import { createNavigationContainerRef } from "@react-navigation/native";

export const navRef = createNavigationContainerRef<any>();

/** class -> its class screen route (Class 10 is "Home", as in the old design) */
export const CLASS_ROUTE: Record<string, string> = {
  "Class 12": "Class12",
  "Class 11": "Class11",
  "Class 10": "Home",
  "Class 9": "Class9",
  "Class 8": "Class8",
  "Class 7": "Class7",
};

const ROUTE_CLASS: Record<string, string> = Object.fromEntries(
  Object.entries(CLASS_ROUTE).map(([c, r]) => [r, c]),
);

/** the class a screen belongs to (from its route name or params), or undefined */
export function classOf(
  route: { name: string; params?: any } | undefined,
): string | undefined {
  if (!route) return undefined;
  const p = route.params || {};
  const m =
    typeof p.className === "string" ? p.className.match(/^Class \d+/) : null;
  if (m) return m[0];
  if (ROUTE_CLASS[route.name]) return ROUTE_CLASS[route.name];
  const r = route.name.match(/^Class(\d+)/);
  if (r) return `Class ${r[1]}`;
  if (typeof p.subject === "string") {
    const s = p.subject.match(/Class \d+/);
    if (s) return s[0];
    if (p.subject === "Mathematics" || p.subject === "Science")
      return "Class 10";
  }
  if (typeof p.chapterId === "string") {
    const c = p.chapterId.match(/(?:^|-)c(\d+)-/);
    if (c) return `Class ${c[1]}`;
    return "Class 10";
  }
  if (route.name === "ScienceTopics") return "Class 10";
  return undefined;
}

export type FooterTab = "progress" | "exam" | "home" | "mistakes" | "myClass";

/** which footer button lights up on a screen */
export function footerTabOf(routeName: string): FooterTab | undefined {
  if (routeName === "ClassSelector") return "home";
  if (routeName === "Progress") return "progress";
  if (routeName === "Exam") return "exam";
  if (routeName === "Mistakes") return "mistakes";
  if (["AboutEducator", "Profile", "Search"].includes(routeName))
    return undefined;
  return "myClass";
}
