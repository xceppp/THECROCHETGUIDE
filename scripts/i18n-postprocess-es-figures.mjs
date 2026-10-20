#!/usr/bin/env node
/** Normalize figcaption labels and common EN leftovers in ES wallet posts. */
import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = join(import.meta.dirname, "..");
const files = process.argv.slice(2);

const replacements = [
  [/<figcaption>Diagram\.\s*/gi, "<figcaption>Diagrama. "],
  [/<figcaption>Diagrama\. Diagram\./gi, "<figcaption>Diagrama."],
  [/"Illustration\./g, '"Ilustración.'],
  [/"Ilustración\. Illustration\./g, '"Ilustración.'],
  [/Términos de EE\. UU\./g, "Términos estadounidenses"],
  [/términos de EE\. UU\./g, "términos estadounidenses"],
];

for (const rel of files) {
  const path = join(ROOT, rel);
  let text = readFileSync(path, "utf8");
  for (const [from, to] of replacements) {
    text = text.replace(from, to);
  }
  writeFileSync(path, text, "utf8");
  console.log("postprocessed", rel);
}
