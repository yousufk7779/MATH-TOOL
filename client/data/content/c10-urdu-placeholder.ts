// Class 10 Urdu (JKBOSE — بہارستانِ اردو، دسویں جماعت): placeholder shown until a chapter is written.
// Same Reference / Q & A / MCQs shape as Class 9 Urdu; replaced chapter by chapter. When a chapter is written,
// its سوال و جواب sub-tabs follow the book's own numbered sections (one tab each, book order, قواعد not گرامر).

import type { C10UrduEntry } from "../c10Urdu";
import { toUrduDigits } from "@/utils/urduFont";

const CATEGORY_UR: Record<string, string> = {
  Prose: "حصۂ نثر",
  Ghazals: "غزلیات",
  "Qasida, Naat & Marsiya": "قصیدہ، نعت اور مرثیہ",
  "Nazms, Rubaiyat & Qita": "نظمیں، رباعیات اور قطعہ",
  "Grammar & Writing": "قواعد اور تخلیقی کام",
};

const card = (accent: string, heading: string, line: string) => `
<div style="padding: 12px; color: #E0E0E0; line-height: 2.1; font-size: 17px; text-align: right;">
  <div style="background: rgba(0,0,0,0.25); border: 1.5px solid ${accent}; border-radius: 12px; padding: 18px; margin-top: 10px;">
    <div style="color: ${accent}; font-weight: bold; margin: 0 0 8px 0; font-size: 20px; text-align: center;">${heading}</div>
    <div style="color: #FFFFFF; margin: 0; font-size: 16px; text-align: center;">${line}</div>
  </div>
</div>`;

export function buildC10UrduPlaceholder(e: C10UrduEntry) {
  const accent = e.gradient[0];
  const page = e.page ? ` • صفحہ ${toUrduDigits(e.page)}` : "";
  const label = `${CATEGORY_UR[e.category] || ""} • ${e.genre} • ${e.name}${page}`;
  return {
    id: e.id,
    number: e.number,
    title: e.name,
    introduction: "",
    isHtmlView: true,
    htmlOverview: card(accent, `📖 ${label}`, "اس سبق کا حوالہ جاتی مواد تیار کیا جا رہا ہے۔"),
    htmlExercises: {
      "ex-c10-urdu": card(accent, `📝 ${e.name}`, "نصابی کتاب کے سوالات اور اُن کے جوابات جلد یہاں شامل کیے جائیں گے۔"),
    },
    exercises: [{ id: "ex-c10-urdu", name: "سوال و جواب", questions: [] }],
    mcqs: [],
  };
}
