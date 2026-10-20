/**
 * Translation coverage report for published English posts vs es/fr/it files.
 *   node scripts/i18n-coverage.mjs
 */
import { readdirSync, readFileSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const postsDir = "src/content/posts";
const i18nDir = "src/content/i18n";
const locales = ["es", "fr", "it"];

const published = readdirSync(postsDir)
  .filter((f) => f.endsWith(".md"))
  .map((f) => {
    const text = readFileSync(join(postsDir, f), "utf8");
    return {
      slug: f.replace(/\.md$/, ""),
      draft: /^draft:\s*true/m.test(text),
    };
  })
  .filter((p) => !p.draft);

const report = {
  generatedAt: new Date().toISOString(),
  englishPublished: published.length,
  locales: {},
};

for (const locale of locales) {
  const dir = join(i18nDir, locale);
  const files = existsSync(dir)
    ? readdirSync(dir).filter((f) => f.endsWith(".md"))
    : [];
  const have = new Set(files.map((f) => f.replace(/\.md$/, "")));
  const missing = published.filter((p) => !have.has(p.slug)).map((p) => p.slug);
  const extra = [...have].filter((s) => !published.some((p) => p.slug === s));
  const pct = published.length
    ? Math.round((have.size / published.length) * 1000) / 10
    : 0;
  report.locales[locale] = {
    translated: [...have].filter((s) => published.some((p) => p.slug === s)).length,
    missing: missing.length,
    coveragePercent: pct,
    missingSlugs: missing,
    extraSlugs: extra,
  };
}

mkdirSync("planning", { recursive: true });
writeFileSync(
  "planning/I18N_COVERAGE.json",
  JSON.stringify(report, null, 2),
  "utf8",
);

console.log(`English published: ${report.englishPublished}`);
for (const locale of locales) {
  const row = report.locales[locale];
  console.log(
    `${locale}: ${row.translated}/${report.englishPublished} (${row.coveragePercent}%) — missing ${row.missing}`,
  );
}
console.log("Wrote planning/I18N_COVERAGE.json");
