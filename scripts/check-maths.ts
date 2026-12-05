// Maths style checker (MATHS_STYLE_RULEBOOK.md). Usage: npm run maths:check -- client/data/content/c9-math-2.ts [...]
// Checks every exercise tab of each chapter file and exits 1 if any rule is broken.
import path from "node:path";
import { pathToFileURL } from "node:url";

type Problem = { tab: string; where: string; rule: string; line: string };

const stripTags = (s: string) =>
  s
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/\s+/g, " ")
    .trim();

function checkTab(tab: string, html: string, out: Problem[]) {
  const body = html.replace(/<style[\s\S]*?<\/style>/g, "");
  const add = (where: string, rule: string, line: string) => out.push({ tab, where, rule, line });

  if (body.includes("^")) add("tab", "uses ^ (write powers raised)", "");
  if (/\*(?![^<]*>)/.test(stripTags(body))) add("tab", "uses * (write ×)", "");
  if (/\b(Note|Tip|Remember|Summary|Shortcut)\s*:/i.test(stripTags(body))) add("tab", "has a Note/Tip/Summary line", "");

  // Card layout (Classes 10-12): q-card > (sub-item >) sol-box > sol-title + sol-step lines + ans-box
  if (body.includes('class="q-card"')) {
    const cards = body.split(/(?=<div class="q-card")/).slice(1);
    cards.forEach((card, ci) => {
      const title = stripTags((card.match(/<div class="q-title"[^>]*>([\s\S]*?)<\/div>/) || ["", `card ${ci + 1}`])[1]).slice(0, 18);
      const boxes = card.split(/(?=<div class="sol-box")/).slice(1);
      if (!boxes.length) add(title, "no solution box", "");
      boxes.forEach((box, bi) => {
        // label: the sub-q just before this box, if any
        const before = card.slice(0, card.indexOf(box));
        const subs = before.match(/<div class="sub-q"[^>]*>([\s\S]*?)<\/div>/g);
        const sub = subs ? stripTags(subs[subs.length - 1]).match(/^\(?[ivx]+\)|^\([a-z]\)/)?.[0] || "" : "";
        const where = `${title}${sub ? " " + sub : boxes.length > 1 ? ` box ${bi + 1}` : ""}`;
        if (!/class="ans-box"/.test(box)) add(where, "no Final Answer box", "");
        const stepStart = box.indexOf('class="sol-step"');
        if (stepStart < 0) return;
        let steps = box.slice(stepStart);
        const ansAt = steps.indexOf('class="ans-box"');
        if (ansAt >= 0) steps = steps.slice(0, ansAt);
        const lines = steps
          .replace(/<svg[\s\S]*?<\/svg>/g, "")
          .replace(/<table[\s\S]*?<\/table>/g, "\n")
          .split(/<\/div>|<br\s*\/?>|<\/p>|<\/li>/)
          .map((raw) => ({ raw, text: stripTags(raw.replace(/^[^>]*>/, (s) => (s.startsWith("class=") ? "" : s))) }))
          .filter((l) => l.text);
        for (const l of lines) {
          if (/class="method"|class="sol-title"|class="diagram-caption"/.test(l.raw)) continue;
          if (/:\s*$/.test(l.text)) add(where, "caption not marked as .method", l.text);
          // the "=" inside P(X = r), P(Z = r) is notation, not a step
          const segments = l.text.replace(/\bP\([A-Z]\s*[=≤≥<>]\s*[^()]*\)/g, "P(·)").replace(/=\s*(LHS|RHS)\s*$/, "").split(/,\s|\sand\s|\sor\s|;\s/);
          if (segments.some((s) => (s.match(/=/g) || []).length >= 2)) add(where, "two steps on one line", l.text);
        }
      });
    });
    return;
  }

  // Each question block
  // A figure (svg / image) may sit between the question and its solution.
  const qRe =
    /<div class="question">([\s\S]*?)<\/div>((?:(?!<div class="question">)[\s\S])*?)<div class="solution">([\s\S]*?)<\/div>\s*(?=<div class="question">|<\/div>\s*$)/g;
  let m: RegExpExecArray | null;
  let qCount = 0;
  while ((m = qRe.exec(body))) {
    qCount++;
    const qLabel = stripTags(m[1]).slice(0, 12);
    const sol = m[3];
    // sub-parts: split on subpart spans that start a part "(i)", "(ii)" ...
    const parts = sol.split(/(?=<span class="subpart">\s*\([ivx]+\))/);
    for (const part of parts) {
      if (!stripTags(part)) continue;
      const pLabel = (stripTags(part).match(/^\([ivx]+\)/) || [""])[0];
      const where = `${qLabel} ${pLabel}`.trim();
      if (!/Solution:/.test(part)) add(where, "no Solution: heading", "");
      if (!/class="ans-box"/.test(part)) add(where, "no Final Answer box", "");
      const lines = part
        .replace(/<div class="ans-box">[\s\S]*?<\/div>/g, "\n")
        .split(/<br\s*\/?>|\n/)
        .map((raw) => ({ raw, text: stripTags(raw) }))
        .filter((l) => l.text);
      for (const l of lines) {
        // question-part labels, the Solution heading and method captions are not steps
        if (/class="subpart"|Solution:|class="method"/.test(l.raw)) continue;
        // caption not marked as method
        if (/:\s*$/.test(l.text)) add(where, "caption not marked as .method", l.text);
        // two steps on one line. A list of values ("a = 1, b = 2 and c = 3") is not a chain,
        // and a trailing "= LHS"/"= RHS" is allowed. The "=" inside P(X = r), P(Z = r) is notation, not a step.
        const segments = l.text.replace(/\bP\([A-Z]\s*[=≤≥<>]\s*[^()]*\)/g, "P(·)").replace(/=\s*(LHS|RHS)\s*$/, "").split(/,\s|\sand\s|\sor\s|;\s/);
        if (segments.some((s) => (s.match(/=/g) || []).length >= 2)) add(where, "two steps on one line", l.text);
      }
    }
  }
  const allQ = (body.match(/<div class="question">/g) || []).length;
  if (qCount === 0) add("tab", "no questions found (layout not recognised)", "");
  else if (qCount !== allQ) add("tab", `only ${qCount} of ${allQ} questions could be checked (layout not recognised)`, "");
}

async function main() {
  const files = process.argv.slice(2).filter((a) => a.endsWith(".ts"));
  if (!files.length) {
    console.error("Give one or more chapter files, e.g. npm run maths:check -- client/data/content/c9-math-2.ts");
    process.exit(2);
  }
  let total = 0;
  for (const f of files) {
    const mod = await import(pathToFileURL(path.resolve(f)).href);
    const chapter = Object.values(mod).find((v: any) => v && typeof v === "object" && "htmlExercises" in v) as any;
    if (!chapter) {
      console.log(`${f}: no htmlExercises`);
      continue;
    }
    const problems: Problem[] = [];
    for (const [tab, html] of Object.entries(chapter.htmlExercises as Record<string, string>)) checkTab(tab, html, problems);
    total += problems.length;
    if (!problems.length) console.log(`✓ ${f}: all Maths style checks passed`);
    else {
      console.log(`✗ ${f}: ${problems.length} problem(s)`);
      for (const p of problems) console.log(`  [${p.tab}] ${p.where}: ${p.rule}${p.line ? `  →  ${p.line}` : ""}`);
    }
  }
  process.exit(total ? 1 : 0);
}

main();
