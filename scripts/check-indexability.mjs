// Regression checks for indexability. Run after `astro build`.
//   node scripts/check-indexability.mjs
// The sitemap writer itself stays in astro.config.mjs. This script only reads
// the files that build produced.
import { readFileSync, readdirSync, existsSync } from "node:fs";

const SITE = "https://www.crochetexplained.com";
const problems = [];

const robots = existsSync("public/robots.txt")
  ? readFileSync("public/robots.txt", "utf8")
  : "";
if (!robots.includes(`Sitemap: ${SITE}/sitemap-index.xml`)) {
  problems.push("robots.txt is missing the sitemap index URL");
}
if (/Disallow:\s*\/crochet-gauge-calculator\//.test(robots)) {
  problems.push("robots.txt blocks the gauge calculator");
}
if (!/Disallow:\s*\/tools\//.test(robots)) {
  problems.push("robots.txt does not disallow the internal /tools/ queue");
}

if (!existsSync("dist/sitemap-index.xml")) {
  problems.push("dist/sitemap-index.xml was not written");
}
const sitemapFiles = existsSync("dist")
  ? readdirSync("dist").filter((file) => /^sitemap-\d+\.xml$/.test(file))
  : [];
if (sitemapFiles.length === 0) problems.push("no sitemap-N.xml in dist");

const xml = sitemapFiles
  .map((file) => readFileSync(`dist/${file}`, "utf8"))
  .join("\n");
const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const localeLocs = locs.filter((loc) => /\/(es|fr|it)\//.test(loc));
if (localeLocs.length) {
  problems.push(`sitemap lists ${localeLocs.length} noindex locale URLs`);
}
for (const blocked of ["/tools/", "/cookie-settings/", "/privacy-eu/", "/privacy-us/"]) {
  if (locs.some((loc) => loc.includes(blocked))) {
    problems.push(`sitemap lists ${blocked}`);
  }
}
const dupes = locs.filter((loc, index) => locs.indexOf(loc) !== index);
if (dupes.length) problems.push(`duplicate sitemap locs ${dupes.length}`);
for (const loc of locs) {
  if (!loc.startsWith(`${SITE}/`) || !loc.endsWith("/")) {
    problems.push(`sitemap loc is not a www trailing-slash URL: ${loc}`);
    break;
  }
}

const sample = "dist/crochet-abbreviations-chart/index.html";
if (existsSync(sample)) {
  const html = readFileSync(sample, "utf8");
  if (/hreflang="(?:es|fr|it)"/.test(html)) {
    problems.push("English page still advertises a noindex hreflang");
  }
  if (!html.includes('rel="canonical" href="https://www.crochetexplained.com/crochet-abbreviations-chart/"')) {
    problems.push("sample canonical is not the www trailing-slash URL");
  }
  if (/name="robots" content="noindex/.test(html)) {
    problems.push("English chart is noindex");
  }
}

const localeSample = "dist/es/crochet-abbreviations-chart/index.html";
if (existsSync(localeSample)) {
  const html = readFileSync(localeSample, "utf8");
  if (!/name="robots" content="noindex, nofollow"/.test(html)) {
    problems.push("Spanish page is missing noindex, nofollow");
  }
  if (/rel="alternate" hreflang=/.test(html)) {
    problems.push("noindex Spanish page still emits hreflang");
  }
}

const pumpkin = "dist/pumpkin-crochet-wallet/index.html";
if (existsSync(pumpkin)) {
  const html = readFileSync(pumpkin, "utf8");
  if (html.includes("/it/pumpkin-crochet-wallet/")) {
    problems.push("English pumpkin page points at the missing Italian translation");
  }
}

const titles = new Map();
const descriptions = new Map();
for (const file of readdirSync("src/content/posts").filter((name) => name.endsWith(".md"))) {
  const text = readFileSync(`src/content/posts/${file}`, "utf8");
  if (/^draft:\s*true/m.test(text)) continue;
  const slug = file.replace(/\.md$/, "");
  const title = text.match(/^title:\s*"([^"]+)"/m)?.[1] ?? "";
  const description = text.match(/^description:\s*"([^"]+)"/m)?.[1] ?? "";
  if (titles.has(title)) problems.push(`duplicate title: ${slug} and ${titles.get(title)}`);
  else titles.set(title, slug);
  if (descriptions.has(description)) {
    problems.push(`duplicate description: ${slug} and ${descriptions.get(description)}`);
  } else descriptions.set(description, slug);
  if (!/^quickAnswer:/m.test(text)) problems.push(`${slug}: missing quickAnswer`);
}

console.log(`indexability locs ${locs.length}, problems ${problems.length}`);
for (const problem of problems) console.log("  " + problem);
if (problems.length) process.exitCode = 1;
