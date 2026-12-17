/**
 * The app's route names and their params (used for typed navigation by the screens).
 * The navigator itself is client/new-design/NewDesignRoot.tsx; the old design's navigator was
 * removed in 1.0.22, when the new design became the only design.
 */
import { Note } from "@/utils/storage";

export type RootStackParamList = {
  ClassSelector: undefined;
  Home: undefined;
  Class12: undefined;
  Class12Science: undefined;
  Class12Biology: undefined;
  Class12English: undefined;
  Class11: undefined;
  Class11Science: undefined;
  Class11Biology: undefined;
  Class11English: undefined;
  Class9: undefined;
  Class8: undefined;
  Class7: undefined;
  Class8SocialScience: { className?: string } | undefined;
  Class7English: undefined;
  Class7SocialScience: { className?: string } | undefined;
  Class9SocialScience: { className?: string } | undefined;
  Class10SocialScience: { className?: string } | undefined;
  Class10English: undefined;
  Class9English: undefined;
  Class8English: undefined;
  Class8Urdu: undefined;
  Class9Urdu: undefined;
  Class10Urdu: undefined;
  ScienceTopics: { className?: string } | undefined;
  ChapterList:
    | { subject?: string; topic?: string; className?: string }
    | undefined;
  Solution: {
    chapterId: string;
    chapterName: string;
    exerciseId?: string;
    questionId?: string;
    className?: string;
    /** opened from My Important: the card to show */
    jump?: { section: "overview" | "exercises" | "mcq"; sub?: string; cid: number; title?: string };
  };
  QuickNotes: { className?: string } | undefined;
  NoteEditor: { note?: Note; className?: string } | undefined;
  Quiz:
    | {
        className?: string;
        daily?: boolean;
        mistakes?: string;
        /** NEW DESIGN trial: start this subject's quiz at once */
        subject?: string;
      }
    | undefined;
  Mistakes: { className: string };
  Exam: {
    className: string;
    /** NEW DESIGN trial: the new Exam Mode steps (subject → chapter or "all" → time, then start) */
    subject?: string;
    chapterId?: string;
    chapterLabel?: string;
    size?: number;
  };
  Bookmarks: { className: string };
  Search: { className?: string } | undefined;
  Progress: { className?: string } | undefined;
  NewsEvents: { className?: string } | undefined;
  AboutEducator: { className?: string } | undefined;
  GlobalPYQ: { className?: string } | undefined;
};
