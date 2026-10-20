import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const enPath = path.join(root, "src/content/posts/how-to-crochet-a-strap-bag.md");
const enFull = fs.readFileSync(enPath, "utf8");
const enBody = enFull.slice(enFull.indexOf("## How to measure"));

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function translate(text, langpair) {
  const url = new URL("https://api.mymemory.translated.net/get");
  url.searchParams.set("q", text.slice(0, 480));
  url.searchParams.set("langpair", langpair);
  const res = await fetch(url);
  const data = await res.json();
  if (data.responseStatus !== 200) throw new Error(data.responseDetails || "translate failed");
  return data.responseData.translatedText;
}

function fixFr(text) {
  return text
    .replace(/\bsc\b/gi, "ms")
    .replace(/single crochet/gi, "ms")
    .replace(/Single crochet/g, "Ms")
    .replace(/half double crochet/gi, "m.b.")
    .replace(/double crochet/gi, "br")
    .replace(/turning chain/gi, "chaîne de tour")
    .replace(/foundation chain/gi, "chaîne de fond");
}

function fixIt(text) {
  return text
    .replace(/\bsc\b/gi, "mb")
    .replace(/single crochet/gi, "maglia bassa")
    .replace(/Single crochet/g, "Maglia bassa")
    .replace(/half double crochet/gi, "m.a.")
    .replace(/double crochet/gi, "m.a.l.")
    .replace(/turning chain/gi, "catenella di svolta")
    .replace(/foundation chain/gi, "catenella di base");
}

async function translateBody(langpair, fixFn) {
  const blocks = enBody.split(/\n(?=## )/);
  const out = [];
  for (const block of blocks) {
    const lines = block.split("\n");
    const chunk = [];
    async function flushChunk() {
      if (!chunk.length) return;
      let joined = chunk.join("\n");
      chunk.length = 0;
      while (joined.length > 0) {
        let piece = joined.slice(0, 480);
        if (joined.length > 480) {
          const breakAt = Math.max(piece.lastIndexOf("\n"), piece.lastIndexOf(". "));
          if (breakAt > 200) piece = joined.slice(0, breakAt + 1);
        }
        out.push(fixFn(await translate(piece.trim(), langpair)));
        joined = joined.slice(piece.length).trimStart();
        await sleep(400);
      }
    }

    for (const line of lines) {
      if (
        !line.trim() ||
        line.startsWith("<") ||
        line.startsWith("!") ||
        line.startsWith("---") ||
        /^\|[-\s|]+\|$/.test(line.trim()) ||
        line.includes('src="/diagrams/') ||
        line.includes("../../assets/")
      ) {
        await flushChunk();
        out.push(line);
        continue;
      }
      chunk.push(line);
    }
    await flushChunk();
  }
  return out.join("\n");
}

async function main() {
  const frHead = fs
    .readFileSync(path.join(root, "src/content/i18n/fr/how-to-crochet-a-strap-bag.md"), "utf8")
    .slice(0, fs.readFileSync(path.join(root, "src/content/i18n/fr/how-to-crochet-a-strap-bag.md"), "utf8").indexOf("## Comment garder"));
  const itHead = fs
    .readFileSync(path.join(root, "src/content/i18n/it/how-to-crochet-a-strap-bag.md"), "utf8")
    .slice(0, fs.readFileSync(path.join(root, "src/content/i18n/it/how-to-crochet-a-strap-bag.md"), "utf8").indexOf("## Come mantenere"));

  console.log("Translating FR body...");
  const frBody = await translateBody("en|fr", fixFr);
  fs.writeFileSync(
    path.join(root, "src/content/i18n/fr/how-to-crochet-a-strap-bag.md"),
    frHead.trimEnd() + "\n\n" + frBody.trim() + "\n",
  );

  console.log("Translating IT body...");
  const itBody = await translateBody("en|it", fixIt);
  fs.writeFileSync(
    path.join(root, "src/content/i18n/it/how-to-crochet-a-strap-bag.md"),
    itHead.trimEnd() + "\n\n" + itBody.trim() + "\n",
  );

  console.log("Done.");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
