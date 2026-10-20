import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const es = fs.readFileSync(
  path.join(root, "src/content/i18n/es/how-to-crochet-a-strap-bag.md"),
  "utf8",
);
const esBody = es.slice(es.indexOf("## Cómo mantener"));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function gTranslate(text, sl, tl) {
  const url =
    "https://translate.googleapis.com/translate_a/single?client=gtx&sl=" +
    sl +
    "&tl=" +
    tl +
    "&dt=t&q=" +
    encodeURIComponent(text.slice(0, 4500));
  const res = await fetch(url);
  const data = await res.json();
  return data[0].map((x) => x[0]).join("");
}

function chunkText(text, max = 420) {
  const out = [];
  let rest = text;
  while (rest.length) {
    let piece = rest.slice(0, max);
    if (rest.length > max) {
      const br = Math.max(piece.lastIndexOf("\n"), piece.lastIndexOf(". "));
      if (br > 120) piece = rest.slice(0, br + 1);
    }
    out.push(piece.trim());
    rest = rest.slice(piece.length).trimStart();
  }
  return out.filter(Boolean);
}

function fixFr(text) {
  return text
    .replace(/point bas/gi, "ms")
    .replace(/points bas/gi, "ms")
    .replace(/maille serrée/gi, "ms")
    .replace(/mailles serrées/gi, "ms")
    .replace(/demi-bride/gi, "m.b.")
    .replace(/bride/gi, "br")
    .replace(/chaîne de rotation/gi, "chaîne de tour")
    .replace(/mobile/gi, "téléphone")
    .replace(/Mobile/g, "Téléphone");
}

function fixIt(text) {
  return text
    .replace(/punto basso/gi, "maglia bassa")
    .replace(/punti bassi/gi, "maglie basse")
    .replace(/maglia bassa bassa/gi, "maglia bassa")
    .replace(/mezzo punto alto/gi, "m.a.")
    .replace(/punto alto/gi, "m.a.l.")
    .replace(/catena di rotazione/gi, "catenella di svolta")
    .replace(/telefono cellulare/gi, "telefono")
    .replace(/mobile/gi, "telefono");
}

async function translateBody(sl, tl, fixFn) {
  const chunks = chunkText(esBody);
  const parts = [];
  for (let i = 0; i < chunks.length; i++) {
    parts.push(fixFn(await gTranslate(chunks[i], sl, tl)));
    if (i % 5 === 0) process.stdout.write(".");
    await sleep(120);
  }
  console.log();
  return parts.join("\n\n");
}

async function main() {
  const frPath = path.join(root, "src/content/i18n/fr/how-to-crochet-a-strap-bag.md");
  const itPath = path.join(root, "src/content/i18n/it/how-to-crochet-a-strap-bag.md");
  const frHead = fs.readFileSync(frPath, "utf8").slice(0, fs.readFileSync(frPath, "utf8").indexOf("## Comment garder"));
  const itHead = fs.readFileSync(itPath, "utf8").slice(0, fs.readFileSync(itPath, "utf8").indexOf("## Come mantenere"));

  console.log("FR from ES");
  const frBody = await translateBody("es", "fr", fixFr);
  fs.writeFileSync(frPath, frHead.trimEnd() + "\n\n" + frBody.trim() + "\n");

  console.log("IT from ES");
  const itBody = await translateBody("es", "it", fixIt);
  fs.writeFileSync(itPath, itHead.trimEnd() + "\n\n" + itBody.trim() + "\n");

  console.log("Done.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
