/**
 * One-off: translate lipstick holder EN → fr/it with protected markdown regions.
 * Run: node scripts/translate-lipstick-i18n.mjs fr
 *      node scripts/translate-lipstick-i18n.mjs it
 */
import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { join } from "node:path";

const locale = process.argv[2];
if (!locale || !["fr", "it"].includes(locale)) {
  console.error("Usage: node scripts/translate-lipstick-i18n.mjs fr|it");
  process.exit(1);
}

const root = join(import.meta.dirname, "..");
const src = join(root, "src/content/posts/how-to-crochet-a-lipstick-holder.md");
const out = join(root, `src/content/i18n/${locale}/how-to-crochet-a-lipstick-holder.md`);

const en = readFileSync(src, "utf8");

/** Split into translatable chunks; keep figures, img paths, diagram alts as placeholders. */
const PLACE = "\u0000";
const protectedParts = [];
let text = en.replace(/(<figure[\s\S]*?<\/figure>)/g, (m) => {
  protectedParts.push(m);
  return `${PLACE}F${protectedParts.length - 1}${PLACE}`;
});
text = text.replace(/(!\[[^\]]*\]\([^)]+\)(?:\s+"[^"]*")?)/g, (m) => {
  protectedParts.push(m);
  return `${PLACE}I${protectedParts.length - 1}${PLACE}`;
});
text = text.replace(/(<div class="(?:tip|warning)">[\s\S]*?<\/div>)/g, (m) => {
  protectedParts.push(m);
  return `${PLACE}D${protectedParts.length - 1}${PLACE}`;
});

const py = `
import json, re, sys, time
from deep_translator import GoogleTranslator

locale = sys.argv[1]
chunks = json.loads(sys.stdin.read())
target = "french" if locale == "fr" else "italian"
tr = GoogleTranslator(source="en", target=target)

def translate_batch(texts):
    out = []
    for i, t in enumerate(texts):
        t = t.strip()
        if not t or t.startswith("---") and t.endswith("---"):
            out.append(t)
            continue
        if not re.search(r"[A-Za-z]", t):
            out.append(t)
            continue
        for attempt in range(5):
            try:
                out.append(tr.translate(t))
                break
            except Exception as e:
                time.sleep(1.5 * (attempt + 1))
        else:
            out.append(t)
        if i % 3 == 2:
            time.sleep(0.35)
    return out

result = translate_batch(chunks)
print(json.dumps(result))
`;

const lines = text.split("\n");
const chunks = [];
const chunkMap = [];
let buf = [];
for (const line of lines) {
  if (line.includes(PLACE)) {
    if (buf.length) {
      chunks.push(buf.join("\n"));
      chunkMap.push("text");
      buf = [];
    }
    chunks.push(line);
    chunkMap.push("line");
  } else if (line.startsWith("## ") || line.startsWith("# ") || line.startsWith("---")) {
    if (buf.length) {
      chunks.push(buf.join("\n"));
      chunkMap.push("text");
      buf = [];
    }
    buf.push(line);
  } else {
    buf.push(line);
  }
}
if (buf.length) {
  chunks.push(buf.join("\n"));
  chunkMap.push("text");
}

const proc = spawnSync("python", ["-c", py, locale], {
  input: JSON.stringify(chunks),
  encoding: "utf8",
  maxBuffer: 50 * 1024 * 1024,
});

if (proc.status !== 0) {
  console.error(proc.stderr || proc.stdout);
  process.exit(1);
}

const translated = JSON.parse(proc.stdout);
let outLines = [];
for (let i = 0; i < chunks.length; i++) {
  outLines.push(translated[i] ?? chunks[i]);
}
let body = outLines.join("\n");
for (let i = protectedParts.length - 1; i >= 0; i--) {
  body = body.replace(new RegExp(`${PLACE}[FID]${i}${PLACE}`, "g"), protectedParts[i]);
}

const frontmatterPatch =
  locale === "fr"
    ? {
        title: "Comment crocheter un étui pour rouge à lèvres",
        description:
          "Une petite manche ouverte pour un rouge à lèvres, à la taille de votre tube. Termes US, coton DK, 18 mailles comme compte de départ.",
        tags: '["étui rouge à lèvres", "porteclefs", "débutant", "coton", "restes de fil"]',
        quickAnswer:
          "Une manche ouverte en ms avec une lanière pliée. La base de 18 mailles est un compte de départ. Les tailles viennent des comptes de mailles, pas d’un échantillon fini ; vérifiez la base sur votre propre rouge à lèvres avant de monter le tube.",
        glance: {
          time: "Un tube court, puis une lanière pliée",
          size: "À la taille du rouge à lèvres fermé que vous avez",
          yarn: "Coton DK, ou un fil ferme d’épaisseur similaire",
          hook: "3,0 mm pour commencer, puis le crochet qui correspond à votre tissu",
          yardage: "Non pesé. Une petite pelote de restes.",
        },
      }
    : {
        title: "Come fare un porta-rossetto all’uncinetto",
        description:
          "Una piccola custodia aperta per un rossetto, sulla misura del tubo che hai. Termini USA, cotone DK, 18 punti come conteggio iniziale.",
        tags: '["porta-rossetto", "portachiavi", "principiante", "cotone", "avanzi di filo"]',
        quickAnswer:
          "Una custodia aperta in mb con una cinghia piegata. La base di 18 punti è un conteggio di partenza. Le misure derivano dai conteggi, non da un campione finito; controlla la base sul tuo rossetto prima di lavorare il tubo.",
        glance: {
          time: "Un tubo corto, poi una cinghia piegata",
          size: "Sulla misura del rossetto chiuso che hai",
          yarn: "Cotone DK, o un filo firmo di spessore simile",
          hook: "3,0 mm per iniziare, poi l’uncinetto che corrisponde al tuo tessuto",
          yardage: "Non pesato. Un gomitolo piccolo di avanzi.",
        },
      };

body = body.replace(/^title:.*$/m, `title: "${frontmatterPatch.title}"`);
body = body.replace(/^description:.*$/m, `description: "${frontmatterPatch.description}"`);
body = body.replace(/^tags:.*$/m, `tags: ${frontmatterPatch.tags}`);
body = body.replace(/^quickAnswer:.*$/m, `quickAnswer: "${frontmatterPatch.quickAnswer}"`);
if (!body.includes("translationOf:")) {
  body = body.replace(/^(draft: false)$/m, "$1\ntranslationOf: how-to-crochet-a-lipstick-holder");
}

const abbrRepl =
  locale === "fr"
    ? [
        [/\bMagic ring\b/gi, "Anneau magique"],
        [/\bMR\b/g, "AM"],
        [/\bsc\b/g, "ms"],
        [/\bhdc\b/g, "m.b."],
        [/\bsl st\b/gi, "m. coulée"],
        [/\bch\b/g, "ml"],
        [/\binc\b/g, "augm"],
        [/\bBLO\b/g, "BD"],
        [/\brnd\b/gi, "tour"],
        [/\bFO\b/g, "CO"],
        [/\bRound (\d+)/g, "Tour $1"],
        [/\bRnd (\d+)/g, "Tour $1"],
        [/\bRows (\d+)/g, "Rangs $1"],
        [/\bRow (\d+)/g, "Rang $1"],
        [/\bFoundation:\*\*/g, "**Base :**"],
        [/\bStep (\d+)/g, "Étape $1"],
      ]
    : [
        [/\bMagic ring\b/gi, "Anello magico"],
        [/\bMR\b/g, "AM"],
        [/\bsc\b/g, "mb"],
        [/\bhdc\b/g, "m.a."],
        [/\bsl st\b/gi, "p.biss."],
        [/\bch\b/g, "cat"],
        [/\binc\b/g, "aum"],
        [/\bBLO\b/g, "ST"],
        [/\brnd\b/gi, " giro"],
        [/\bFO\b/g, "CH"],
        [/\bRound (\d+)/g, "Giro $1"],
        [/\bRnd (\d+)/g, "Giro $1"],
        [/\bRows (\d+)/g, "File $1"],
        [/\bRow (\d+)/g, "Fila $1"],
        [/\bStep (\d+)/g, "Passo $1"],
      ];

for (const [re, rep] of abbrRepl) {
  body = body.replace(re, rep);
}

writeFileSync(out, body, "utf8");
console.log("Wrote", out, "lines", body.split("\n").length);
