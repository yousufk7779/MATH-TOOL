/**
 * Builds the app's chapter content files.
 *
 * Source of truth stays in client/data/content/*.ts (+ chapterContent.ts / lazyChapterLoaders.ts).
 * This script resolves every chapter exactly as the app used to (same loaders, same placeholders,
 * same merging) and writes one compressed file per chapter to assets/content/<id>.jgz, plus the
 * manifest client/data/contentAssets.ts. The app then loads only the chapter that is opened,
 * so none of the content sits inside the JS bundle.
 *
 * It also writes the search list (assets/content/search_index.jgz): every chapter's name and,
 * for every topic / question card, its title and first line, so Search works without opening
 * the chapters.
 *
 * Run after ANY content change:   npm run content:build
 * Check it is up to date:          npm run content:check
 */
import fs from "fs";
import path from "path";
import pako from "pako";
import { chapterContents } from "../client/data/chapterContent";
import { lazyChapterLoaders } from "../client/data/lazyChapterLoaders";
import { chapterClass, chapterSubject } from "../client/utils/chapter-info";

const ROOT = path.resolve(__dirname, "..");
const OUT_DIR = path.join(ROOT, "assets", "content");
const MANIFEST = path.join(ROOT, "client", "data", "contentAssets.ts");
const check = process.argv.includes("--check");

// Android resource names allow only [a-z0-9_]
const fileName = (id: string) =>
  id.toLowerCase().replace(/[^a-z0-9]/g, "_") + ".jgz";

const ids = [
  ...new Set([
    ...Object.keys(chapterContents),
    ...Object.keys(lazyChapterLoaders),
  ]),
].sort();

const files = new Map<string, Buffer>();
const manifest: string[] = [];
const seen = new Map<string, string>();
for (const id of ids) {
  const data = chapterContents[id];
  if (!data) continue;
  const json = JSON.stringify(data, (_k, v) => {
    if (typeof v === "function")
      throw new Error(`function value in chapter ${id}`);
    return v;
  });
  const name = fileName(id);
  if (seen.has(name))
    throw new Error(`file name clash: ${id} and ${seen.get(name)}`);
  seen.set(name, id);
  files.set(name, Buffer.from(pako.deflate(json, { level: 9 })));
  manifest.push(
    `  ${JSON.stringify(id)}: require("../../assets/content/${name}"),`,
  );
}

// ---- search list -----------------------------------------------------------------------------
// leftover entries that the app never shows
const LEFTOVER = /^eng-|^c[78]-sci-(bio|chem|phy)-\d+$/;
const ENTITIES: Record<string, string> = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", rsquo: "’", lsquo: "‘",
  rdquo: "”", ldquo: "“", ndash: "–", mdash: "—", hellip: "…", minus: "−", times: "×", deg: "°",
};
const plain = (h: string) =>
  h
    .replace(/<svg[\s\S]*?<\/svg>/g, " ")
    .replace(/<style[\s\S]*?<\/style>/g, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/&#(\d+);/g, (_m, n) => String.fromCharCode(Number(n)))
    .replace(/&([a-z]+);/g, (m, n) => ENTITIES[n] ?? " ")
    .replace(/\s+/g, " ")
    .trim();
// for a first line: block tags (boxes, table cells, list items) become spaces so words don't run together
const plainBlocks = (h: string) =>
  plain(h.replace(/<\/?(?:div|p|li|ul|ol|tr|td|th|br|table|h[1-6]|section)\b[^>]*>/gi, " "));

// chapter names as the app shows them (some chapter files only carry a generic title)
const NAMES = new Map<string, string>();
for (const f of ["chapters", "c7English", "c8English", "c9English", "c10English", "c7Urdu", "c8Urdu", "c9Urdu", "c10Urdu"]) {
  const src = fs.readFileSync(path.join(ROOT, "client", "data", f + ".ts"), "utf8");
  for (const m of src.matchAll(/id:\s*"([^"]+)",[^{}]*?name:\s*"((?:[^"\\]|\\.)*)"/g))
    if (!NAMES.has(m[1])) NAMES.set(m[1], JSON.parse(`"${m[2]}"`));
}

// "Question 4:", "Q12.", "سوال ۳" say nothing about the content
const PLAIN_TITLE = /^(?:✦\s*)?(?:question|q|ques|سوال)\s*[\d۰-۹]+\s*[:.)]?$/i;
const CARD = /<div\s+class=(["'])[^"']*\bq-card\b[^"']*\1[^>]*>/g;
const TITLE = /class=(["'])[^"']*\bq-title\b[^"']*\1[^>]*>([\s\S]*?)<\/div>/;
const QTEXT = /class=(["'])[^"']*\b(?:q-text|sub-q)\b[^"']*\1[^>]*>([\s\S]*?)<\/div>/;

const searchChapters: [string, string, string, string][] = [];
const searchSubs: string[] = [""];
const searchRows: (string | number)[][] = [];
for (const id of ids) {
  const data: any = chapterContents[id];
  if (!data || LEFTOVER.test(id)) continue;
  const pages: [number, string, string][] = [[0, "", data.htmlOverview || ""]];
  for (const [sub, html] of Object.entries(data.htmlExercises || {})) pages.push([1, sub, String(html || "")]);
  const before = searchRows.length;
  const ch = searchChapters.length;
  for (const [section, sub, html] of pages) {
    if (!html) continue;
    const starts = [...html.matchAll(CARD)].map((m) => m.index!);
    let cid = 0;
    starts.forEach((start, k) => {
      const chunk = html.slice(start, starts[k + 1] ?? html.length);
      const tm = chunk.match(TITLE);
      if (!tm) return; // cards without a title are not numbered by the page script either
      const title = plain(tm[2]).slice(0, 60);
      const q = chunk.match(QTEXT);
      // first line only, cut at a word end (keeps the list small)
      const full = plainBlocks(q ? q[2] : chunk.replace(TITLE, ""));
      const body = full.length <= 72 ? full : full.slice(0, 72).replace(/\s+\S*$/, "");
      const named = !PLAIN_TITLE.test(title);
      if (body.length + (named ? title.length : 0) >= 12) {
        let subIdx = searchSubs.indexOf(sub);
        if (subIdx < 0) subIdx = searchSubs.push(sub) - 1;
        // one text line per card: chapter|tab|sub-tab|card|title|first line
        searchRows.push([ch, section, subIdx, cid, (named ? title : "").replace(/[|\n]/g, " "), body.replace(/[|\n]/g, " ")]);
      }
      cid++;
    });
  }
  if (searchRows.length > before)
    searchChapters.push([id, NAMES.get(id) || String(data.title || id), chapterClass(id), chapterSubject(id)]);
}
const SEARCH_FILE = "search_index.jgz";
if (files.has(SEARCH_FILE)) throw new Error("a chapter id clashes with the search list file");
files.set(
  SEARCH_FILE,
  Buffer.from(
    pako.deflate(
      JSON.stringify({
        v: 1,
        ch: searchChapters,
        sub: searchSubs,
        r: searchRows.map((r) => r.join("|")).join("\n"),
      }),
      { level: 9 },
    ),
  ),
);

const manifestSrc =
  "// AUTO-GENERATED by scripts/build-content.ts. Do not edit; run `npm run content:build`.\n" +
  "export const CONTENT_ASSETS: Record<string, number> = {\n" +
  manifest.join("\n") +
  "\n};\n" +
  `export const SEARCH_INDEX: number = require("../../assets/content/${SEARCH_FILE}");\n`;

if (check) {
  let stale = 0;
  const existing = fs.existsSync(OUT_DIR) ? fs.readdirSync(OUT_DIR) : [];
  for (const [name, buf] of files) {
    const p = path.join(OUT_DIR, name);
    // compare decompressed JSON so zlib version differences don't matter
    if (
      !fs.existsSync(p) ||
      pako.inflate(fs.readFileSync(p), { to: "string" }) !==
        pako.inflate(buf, { to: "string" })
    ) {
      console.log("stale:", name);
      stale++;
    }
  }
  for (const name of existing)
    if (!files.has(name)) {
      console.log("extra:", name);
      stale++;
    }
  if (
    !fs.existsSync(MANIFEST) ||
    // ignore line endings: Git may check the file out with CRLF on Windows
    fs.readFileSync(MANIFEST, "utf8").replace(/\r\n/g, "\n") !== manifestSrc
  ) {
    console.log("stale: contentAssets.ts");
    stale++;
  }
  console.log(
    stale
      ? `${stale} content file(s) out of date: run npm run content:build`
      : `content up to date (${files.size - 1} chapters + search list)`,
  );
  process.exit(stale ? 1 : 0);
}

fs.mkdirSync(OUT_DIR, { recursive: true });
for (const name of fs.readdirSync(OUT_DIR))
  if (!files.has(name)) fs.unlinkSync(path.join(OUT_DIR, name));
let total = 0;
for (const [name, buf] of files) {
  const p = path.join(OUT_DIR, name);
  total += buf.length;
  if (!fs.existsSync(p) || !fs.readFileSync(p).equals(buf))
    fs.writeFileSync(p, buf);
}
fs.writeFileSync(MANIFEST, manifestSrc);
console.log(
  `${files.size - 1} chapters → assets/content (${(total / 1048576).toFixed(1)} MB compressed); search list: ${searchRows.length} cards, ${(files.get(SEARCH_FILE)!.length / 1048576).toFixed(2)} MB`,
);
