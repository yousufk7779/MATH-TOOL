/**
 * NEW DESIGN navigation helpers. The new navigator keeps the old route names, so the reused old
 * screens (chapter pages, Quiz, Exam, Progress …) navigate exactly as before.
 */
import { createNavigationContainerRef } from "@react-navigation/native";

import { class10Chapters, otherSubjectsData } from "@/data/chapters";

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

export type FooterTab = "progress" | "exam" | "home" | "mistakes" | "search";

/** which footer button lights up on a screen */
export function footerTabOf(routeName: string): FooterTab | undefined {
  if (routeName === "ClassSelector") return "home";
  if (routeName === "Progress") return "progress";
  if (routeName === "Exam" || routeName === "ExamSetup") return "exam";
  if (routeName === "Mistakes") return "mistakes";
  if (routeName === "Search") return "search";
  return undefined;
}

/* ───────── the grey "where you are" label under the header ───────── */

/** the subject name a student tapped, from the chapter list a chapter belongs to */
function subjectName(listKey: string, topic: string): string {
  if (
    /^Class \d+$/.test(listKey) ||
    /^Class 1[12] (Science|Arts)$/.test(listKey)
  )
    return topic;
  return listKey.replace(/^Class \d+ /, "");
}

let chapterIndex: Record<string, { subject: string; number: number }> | null =
  null;
/** chapter id -> its subject name and chapter number (built once, on first use) */
export function chapterInfo(id: string) {
  if (!chapterIndex) {
    const idx: Record<string, { subject: string; number: number }> = {};
    class10Chapters.forEach((c) => {
      idx[c.id] = { subject: "Mathematics", number: c.number };
    });
    Object.entries(otherSubjectsData).forEach(([key, topics]) =>
      Object.entries(topics).forEach(([topic, list]) =>
        list.forEach((c) => {
          if (!idx[c.id])
            idx[c.id] = { subject: subjectName(key, topic), number: c.number };
        }),
      ),
    );
    chapterIndex = idx;
  }
  return chapterIndex[id];
}

/** "Class 12 English · Chapter 1" for a chapter page */
export function chapterLabel(chapterId: string, cls?: string): string {
  const info = chapterInfo(chapterId);
  const c = cls || classOf({ name: "Solution", params: { chapterId } }) || "";
  if (!info) return c;
  return `${c} ${info.subject} · Chapter ${info.number}`.trim();
}

const FIXED: Record<string, string> = {
  ClassSelector: "Home · Select your class",
  Profile: "My Profile",
  AboutEducator: "About",
  NewsEvents: "News & Events",
  QuickNotes: "My Notes",
  NoteEditor: "My Notes",
  GlobalPYQ: "Previous Year Questions",
};

/** The label of a reused old screen, from its route (new screens pass their own label) */
export function routeLabel(route: { name: string; params?: any }): string {
  const p = route.params || {};
  const cls = classOf(route);
  const withClass = (s: string) => (cls ? `${cls} ${s}` : s);
  switch (route.name) {
    case "Solution":
      return p.chapterId ? chapterLabel(p.chapterId, cls) : withClass("");
    case "Quiz":
      if (p.daily) return withClass("Daily Challenge");
      if (p.mistakes) return withClass(`My Mistakes · ${p.mistakes}`);
      return withClass(p.subject ? `Quiz · ${p.subject}` : "Quiz");
    case "Exam":
      return withClass(
        ["Exam Mode", p.subject, p.chapterLabel].filter(Boolean).join(" · "),
      );
    case "Progress":
      return withClass("My Progress");
    case "Mistakes":
      return withClass("My Mistakes");
    case "Bookmarks":
      return withClass("My Imp. Questions");
    case "Search":
      return "Search";
    case "Class11Science":
    case "Class12Science":
      return withClass("Science");
    case "Class11Biology":
    case "Class12Biology":
      return withClass("Biology");
  }
  return FIXED[route.name] ?? cls ?? "";
}
