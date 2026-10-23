// Classifies every URL in the built sitemap. Does not rewrite the sitemap.
//   node scripts/audit-sitemap.mjs
import { existsSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";

const SITE = "https://www.crochetexplained.com";
const xmlFiles = readdirSync("dist").filter((file) => /^sitemap-\d+\.xml$/.test(file));
const xml = xmlFiles.map((file) => readFileSync(path.join("dist", file), "utf8")).join("\n");
const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
const problems = [];
const groups = new Map();

function groupFor(pathname) {
  const slug = pathname.replace(/^\/|\/$/g, "");
  if (!slug) return "home";
  if (["about", "start-here", "contact", "disclosures", "author/amine", "premium-patterns"].includes(slug)) return "site";
  if (["tutorials", "charts", "free-patterns", "gear", "articles"].includes(slug)) return "hub";
  if (slug.startsWith("crochet-") && ["crochet-gauge-calculator", "crochet-stitch-counter", "crochet-pattern-practice"].includes(slug)) return "tool";
  if (["privacy-policy", "terms"].includes(slug)) return "legal";
  if (existsSync(path.join("src/content/posts", `${slug}.md`))) return "article";
  return "other";
}

for (const loc of locs) {
  let pathname;
  try {
    pathname = new URL(loc).pathname;
  } catch {
    problems.push(`unparseable ${loc}`);
    continue;
  }
  const group = groupFor(pathname);
  groups.set(group, (groups.get(group) ?? 0) + 1);
  if (!loc.startsWith(`${SITE}/`) || !loc.endsWith("/")) problems.push(`not canonical form ${loc}`);
  if (/\/(es|fr|it)\//.test(pathname)) problems.push(`noindex locale ${loc}`);
  const htmlPath = path.join("dist", pathname, "index.html");
  if (!existsSync(htmlPath)) {
    problems.push(`no built page ${loc}`);
    continue;
  }
  const html = readFileSync(htmlPath, "utf8");
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  if (canonical !== loc) problems.push(`canonical ${canonical} != ${loc}`);
  if (/name="robots" content="noindex/.test(html)) problems.push(`noindex in sitemap ${loc}`);
  console.log(`${group}\t${loc}`);
}

console.log("---");
for (const [group, count] of [...groups.entries()].sort()) console.log(`${group} ${count}`);
console.log(`urls ${locs.length}, problems ${problems.length}`);
for (const problem of problems) console.log(`  ${problem}`);
if (problems.length) process.exitCode = 1;
