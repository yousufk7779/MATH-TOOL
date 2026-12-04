/**
 * Maths in quizzes, written the way a student writes it in a notebook: a power is a small raised
 * number, never a "^" sign.  x^2 → x², (64)^(1/2) → (64)<sup>1/2</sup>, e^(∫ P dx) → e<sup>∫ P dx</sup>.
 */

// powers as HTML <sup> (for text shown through ParsedText)
const GROUP_PAREN = /\^\(((?:[^()]|\([^()]*\))*)\)/g; // ^(…), one level of brackets inside
const GROUP_SQUARE = /\^\[([^\]]*)\]/g; // ^[…]
const GROUP_CURLY = /\^\{([^}]*)\}/g; // ^{…}
const SIMPLE = /\^\s?([−-]?[0-9A-Za-zα-ω]+)/g; // ^2, ^x, ^-1, ^n

export function caretToSup(s: string): string {
  if (!s || s.indexOf("^") < 0) return s;
  return s
    .replace(GROUP_PAREN, "<sup>$1</sup>")
    .replace(GROUP_SQUARE, "<sup>$1</sup>")
    .replace(GROUP_CURLY, "<sup>$1</sup>")
    .replace(SIMPLE, "<sup>$1</sup>");
}

// raised characters for plain-text lines (feedback); a power with any other character stays HTML
const RAISED: Record<string, string> = {
  "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹",
  "+": "⁺", "-": "⁻", "−": "⁻", "=": "⁼", "(": "⁽", ")": "⁾",
  a: "ᵃ", b: "ᵇ", c: "ᶜ", d: "ᵈ", e: "ᵉ", f: "ᶠ", g: "ᵍ", h: "ʰ", i: "ⁱ", j: "ʲ", k: "ᵏ", l: "ˡ", m: "ᵐ",
  n: "ⁿ", o: "ᵒ", p: "ᵖ", r: "ʳ", s: "ˢ", t: "ᵗ", u: "ᵘ", v: "ᵛ", w: "ʷ", x: "ˣ", y: "ʸ", z: "ᶻ",
};
const raise = (inner: string): string | null => {
  const t = inner.replace(/\s+/g, "");
  if (!t) return null;
  let out = "";
  for (const ch of t) {
    const r = RAISED[ch];
    if (!r) return null;
    out += r;
  }
  return out;
};

/** <sup>…</sup> → raised characters where every character has one; true in `html` if any power is left as HTML */
export function supToRaised(s: string): { text: string; html: boolean } {
  let html = false;
  const text = s.replace(/<sup>(.*?)<\/sup>/gi, (m, inner: string) => {
    const r = raise(inner.replace(/<[^>]+>/g, ""));
    if (r) return r;
    html = true;
    return m;
  });
  return { text, html };
}
