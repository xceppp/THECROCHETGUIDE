import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const es = fs.readFileSync(
  path.join(root, "src/content/i18n/es/how-to-crochet-a-strap-bag.md"),
  "utf8",
);
const esBody = es.slice(es.indexOf("## Cómo mantener"));

for (const loc of ["fr", "it"]) {
  const p = path.join(root, `src/content/i18n/${loc}/how-to-crochet-a-strap-bag.md`);
  const f = fs.readFileSync(p, "utf8");
  const marker = loc === "fr" ? "## Comment garder" : "## Come mantenere";
  const head = f.slice(0, f.indexOf(marker));
  fs.writeFileSync(p, `${head.trimEnd()}\n\n${esBody}`);
}

console.log("Spliced ES body onto FR/IT heads.");
