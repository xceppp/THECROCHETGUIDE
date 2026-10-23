// Resolves site-root links in articles and a few hub pages.
//   node scripts/check-internal-links.mjs
// Asset paths such as /diagrams/name.svg are checked as files under public/.
// They are not treated as article slugs.
import fs from "fs";
import path from "path";

const root = process.cwd();
const postsDir = path.join(root, "src/content/posts");
const pagesDir = path.join(root, "src/pages");
const publicDir = path.join(root, "public");

const slugs = new Set(
  fs
    .readdirSync(postsDir)
    .filter((name) => name.endsWith(".md"))
    .filter((name) => !/^draft:\s*true/m.test(fs.readFileSync(path.join(postsDir, name), "utf8")))
    .map((name) => name.slice(0, -3)),
);

const pageRoutes = new Set();
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith(".astro")) {
      const rel = path.relative(pagesDir, full).replaceAll("\\", "/").replace(/\.astro$/, "");
      if (rel === "index") pageRoutes.add("/");
      else if (!rel.includes("[")) pageRoutes.add(`/${rel.replace(/\/index$/, "")}/`);
    }
  }
}
walk(pagesDir);

const redirects = new Set([
  "/how-to-crochet-a-laptop-sleeve/",
  "/how-to-crochet-a-book-sleeve/",
  "/how-to-crochet-an-earbud-pouch/",
  "/how-to-crochet-a-lip-balm-holder/",
  "/how-to-crochet-a-ghost-coin-pouch/",
  "/how-to-crochet-a-ghost-candy-bag/",
  "/how-to-crochet-a-pumpkin-treat-bag/",
  "/how-to-crochet-a-mini-shoulder-bag/",
  "/how-to-crochet-a-phone-crossbody/",
]);

const linkRe = /(?:href="|\]\()(\/[^)"'\s]+)/g;
const missingPages = [];
const missingAssets = [];

function normalize(raw) {
  const clean = raw.split("#")[0].split("?")[0];
  if (clean.length > 1 && clean.endsWith("/")) return clean;
  if (/\.[a-z0-9]+$/i.test(clean)) return clean;
  return `${clean}/`;
}

function scan(file) {
  const text = fs.readFileSync(file, "utf8");
  if (/^draft:\s*true/m.test(text)) return;
  for (const match of text.matchAll(linkRe)) {
    const target = normalize(match[1]);
    if (target.startsWith("/diagrams/") || target.startsWith("/images/") || target.startsWith("/fonts/") || target.startsWith("/social/") || /\.(svg|png|jpe?g|webp|gif)$/i.test(target)) {
      const asset = path.join(publicDir, target);
      if (!fs.existsSync(asset)) {
        missingAssets.push({ file: path.relative(root, file), target });
      }
      continue;
    }
    if (target === "/" || pageRoutes.has(target) || redirects.has(target)) continue;
    const slug = target.replace(/^\/|\/$/g, "");
    if (slugs.has(slug) || slug === "articles") continue;
    missingPages.push({ file: path.relative(root, file), target });
  }
}

for (const name of fs.readdirSync(postsDir)) {
  if (name.endsWith(".md")) scan(path.join(postsDir, name));
}
for (const file of [
  "src/pages/index.astro",
  "src/pages/about.astro",
  "src/pages/start-here.astro",
  "src/pages/disclosures.astro",
]) {
  scan(path.join(root, file));
}

console.log(`missing pages ${missingPages.length}, missing assets ${missingAssets.length}`);
for (const row of missingPages) console.log(`page ${row.file} -> ${row.target}`);
for (const row of missingAssets) console.log(`asset ${row.file} -> ${row.target}`);
if (missingPages.length || missingAssets.length) process.exitCode = 1;
