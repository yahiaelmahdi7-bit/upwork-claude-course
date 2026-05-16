#!/usr/bin/env node
/**
 * Post-build: generate dist/sitemap.xml and dist/rss.xml from lesson markdown.
 *
 * Run by `package.json` "postbuild" hook so it lands in the same output as the
 * Vite bundle. Reads the lesson filenames directly from disk; no transpilation
 * needed.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..", "..");
const LESSONS_DIR = path.join(ROOT, "lessons");
const DIST = path.resolve(__dirname, "..", "dist");

const SITE = process.env.SITE_URL || "https://zerotoupwork.com";
const BUILD_TIME = new Date().toISOString();

if (!fs.existsSync(DIST)) {
  console.error("[sitemap] dist/ not found — run after `vite build`");
  process.exit(0);
}

function readLessonMeta(file) {
  const slug = file.replace(/\.md$/, "");
  const raw = fs.readFileSync(path.join(LESSONS_DIR, file), "utf8");
  const h1Match = raw.match(/^#\s+(.+)$/m);
  const title = h1Match ? h1Match[1].trim() : slug;
  // First paragraph after "## Why this matters" or first non-heading paragraph
  let hook = "";
  const whyMatch = raw.match(/##\s+Why this matters\s*\n+([^\n][^\n]*(?:\n[^\n#][^\n]*)*)/);
  if (whyMatch) {
    hook = whyMatch[1].replace(/\s+/g, " ").trim().slice(0, 200);
  }
  // Module id is the first two digits of the filename
  const m = file.match(/^(\d{2})-/);
  const moduleId = m ? m[1] : "00";
  return { slug, title, hook, moduleId };
}

const lessonFiles = fs
  .readdirSync(LESSONS_DIR)
  .filter((f) => /^\d{2}-\d{2}-.*\.md$/.test(f))
  .sort();

const lessons = lessonFiles.map(readLessonMeta);
const moduleIds = Array.from(new Set(lessons.map((l) => l.moduleId))).sort();

// --- sitemap.xml ---
const urls = [
  `${SITE}/`,
  `${SITE}/modules`,
  `${SITE}/examples`,
  `${SITE}/flashcards`,
  `${SITE}/progress`,
  ...moduleIds.map((id) => `${SITE}/module/${id}`),
  ...lessons.map((l) => `${SITE}/lesson/${l.slug}`),
];

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) =>
      `  <url><loc>${u}</loc><lastmod>${BUILD_TIME}</lastmod><changefreq>monthly</changefreq></url>`
  )
  .join("\n")}
</urlset>
`;

fs.writeFileSync(path.join(DIST, "sitemap.xml"), sitemap);
console.log(`[sitemap] wrote ${urls.length} URLs`);

// --- robots.txt ---
const robots = `User-agent: *
Allow: /
Sitemap: ${SITE}/sitemap.xml
`;
fs.writeFileSync(path.join(DIST, "robots.txt"), robots);
console.log("[sitemap] wrote robots.txt");

// --- rss.xml ---
function xmlEscape(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

const rssItems = lessons
  .map(
    (l) => `    <item>
      <title>${xmlEscape(l.title)}</title>
      <link>${SITE}/lesson/${l.slug}</link>
      <guid isPermaLink="true">${SITE}/lesson/${l.slug}</guid>
      <description>${xmlEscape(l.hook)}</description>
    </item>`
  )
  .join("\n");

const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>From Zero to Upwork Income — Claude Edition</title>
    <link>${SITE}</link>
    <description>A 61-lesson course on using Claude to earn freelance income on Upwork.</description>
    <language>en</language>
    <lastBuildDate>${BUILD_TIME}</lastBuildDate>
${rssItems}
  </channel>
</rss>
`;

fs.writeFileSync(path.join(DIST, "rss.xml"), rss);
console.log(`[sitemap] wrote rss.xml (${lessons.length} items)`);
