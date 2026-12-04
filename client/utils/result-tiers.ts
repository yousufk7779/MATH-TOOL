/**
 * Quiz result levels (Quiz, Daily Challenge, Mistake practice, Exam Mode): six bands, each with its own
 * colour, emoji, stars, English + Urdu words and a line the quiz voice reads out.
 *   0–40 · 41–59 · 60–79 · 80–89 · 90–99 · 100
 */
export interface ResultTier {
  min: number;
  emoji: string;
  title: string;
  message: string;
  urTitle: string;
  urMessage: string;
  /** main colour (title, ring) and the frame's second colour */
  color: string;
  color2: string;
  /** 1–5 stars shown on the card (100% shows a crown row instead) */
  stars: number;
  /** emoji line above the badge */
  confetti: string;
}

export const RESULT_TIERS: ResultTier[] = [
  {
    min: 100,
    emoji: "👑",
    title: "PERFECT SCORE!",
    message:
      "Every single answer right! You're a true champion — take a bow! 🏆",
    urTitle: "سو فیصد! کمال!",
    urMessage: "ہر جواب درست — بے مثال! آپ سچے چیمپئن ہیں! 🏆",
    color: "#FFD700",
    color2: "#FF8F00",
    stars: 5,
    confetti: "🎉 🎊 🥳 🎊 🎉",
  },
  {
    min: 90,
    emoji: "🏆",
    title: "Outstanding!",
    message: "Brilliant! You're nearly perfect — keep shining!",
    urTitle: "شاندار!",
    urMessage: "بہت خوب! آپ تقریباً پورے نمبر لے آئے — یوں ہی چمکتے رہیے!",
    color: "#FFC400",
    color2: "#FF6D00",
    stars: 5,
    confetti: "🎉 ✨ 🎊",
  },
  {
    min: 80,
    emoji: "🌟",
    title: "Excellent!",
    message: "Great work! You really understand this. 90% is just a step away!",
    urTitle: "بہت عمدہ!",
    urMessage:
      "زبردست! آپ یہ سبق اچھی طرح سمجھ چکے ہیں۔ نوّے فیصد بس ایک قدم دور ہے!",
    color: "#00E5FF",
    color2: "#2979FF",
    stars: 4,
    confetti: "✨ 👏 ✨",
  },
  {
    min: 60,
    emoji: "👍",
    title: "Good Job!",
    message:
      "Solid effort! A little more practice and you'll be in the top league.",
    urTitle: "اچھا کام!",
    urMessage: "اچھی محنت! تھوڑی سی مشق اور، تو آپ سب سے آگے ہوں گے۔",
    color: "#00E676",
    color2: "#00897B",
    stars: 3,
    confetti: "💪 📈",
  },
  {
    min: 41,
    emoji: "📚",
    title: "Getting There!",
    message:
      "You know the basics. Revise the tricky ones and you'll jump higher!",
    urTitle: "منزل قریب ہے!",
    urMessage:
      "بنیادی باتیں آپ جانتے ہیں۔ مشکل سوال دُہرائیے اور آپ اور آگے بڑھیں گے!",
    color: "#FFA726",
    color2: "#F4511E",
    stars: 2,
    confetti: "📖 💡",
  },
  {
    min: 0,
    emoji: "🌱",
    title: "Don't Give Up!",
    message:
      "Every expert was once a beginner. Read the chapter once more and try again!",
    urTitle: "ہمت نہ ہاریے!",
    urMessage:
      "ہر ماہر کبھی نیا سیکھنے والا تھا۔ سبق ایک بار پھر پڑھیے اور دوبارہ کوشش کیجیے!",
    color: "#FF6B9D",
    color2: "#D81B60",
    stars: 1,
    confetti: "🌱 💡",
  },
];

/** The level for a percentage (0–100). */
export function tierFor(pct: number): ResultTier {
  return (
    RESULT_TIERS.find((t) => pct >= t.min) ||
    RESULT_TIERS[RESULT_TIERS.length - 1]
  );
}

/** What the quiz voice says when the result card opens. */
export function resultSpeech(
  t: ResultTier,
  score: number,
  total: number,
  urdu: boolean,
): string {
  const clean = (s: string) => s.replace(/[—–]/g, ",");
  if (urdu)
    return `${t.urTitle} آپ نے ${total} میں سے ${score} سوال درست کیے۔ ${clean(t.urMessage)}`;
  const title = t.min === 100 ? "Perfect score!" : t.title;
  return `${title} You scored ${score} out of ${total}. ${clean(t.message)}`;
}
