/**
 * One-off: translate drawstring bag EN → fr/it with Google Translate + stitch term fixes.
 * Run: node scripts/translate-drawstring-i18n.mjs fr
 *      node scripts/translate-drawstring-i18n.mjs it
 */
import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { join } from "node:path";

const locale = process.argv[2];
if (!locale || !["fr", "it"].includes(locale)) {
  console.error("Usage: node scripts/translate-drawstring-i18n.mjs fr|it");
  process.exit(1);
}

const root = join(import.meta.dirname, "..");
const src = join(root, "src/content/posts/how-to-crochet-a-drawstring-bag.md");
const out = join(root, `src/content/i18n/${locale}/how-to-crochet-a-drawstring-bag.md`);

const en = readFileSync(src, "utf8");

const PLACE = "\u0000";
const protectedParts = [];
let text = en.replace(/(!\[[^\]]*\]\([^)]+\))/g, (m) => {
  protectedParts.push(m);
  return `${PLACE}IMG${protectedParts.length - 1}${PLACE}`;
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
        if not t:
            out.append(t)
            continue
        if t.startswith("---") and "title:" in t:
            out.append(t)
            continue
        if not re.search(r"[A-Za-z]", t):
            out.append(t)
            continue
        for attempt in range(6):
            try:
                out.append(tr.translate(t))
                break
            except Exception:
                time.sleep(2 * (attempt + 1))
        else:
            out.append(t)
        if i % 2 == 1:
            time.sleep(0.4)
    return out

result = translate_batch(chunks)
print(json.dumps(result))
`;

const lines = text.split("\n");
const chunks = [];
let buf = [];
for (const line of lines) {
  if (line.includes(PLACE)) {
    if (buf.length) {
      chunks.push(buf.join("\n"));
      buf = [];
    }
    chunks.push(line);
  } else if (line.startsWith("## ") || line.startsWith("### ") || line === "---") {
    if (buf.length) {
      chunks.push(buf.join("\n"));
      buf = [];
    }
    if (line === "---") {
      chunks.push(line);
    } else {
      buf.push(line);
    }
  } else {
    buf.push(line);
  }
}
if (buf.length) chunks.push(buf.join("\n"));

const proc = spawnSync("python", ["-c", py, locale], {
  input: JSON.stringify(chunks),
  encoding: "utf8",
  maxBuffer: 80 * 1024 * 1024,
  timeout: 600000,
});

if (proc.status !== 0) {
  console.error(proc.stderr || proc.stdout);
  process.exit(1);
}

const translated = JSON.parse(proc.stdout);
let body = translated.join("\n");
for (let i = protectedParts.length - 1; i >= 0; i--) {
  body = body.replace(new RegExp(`${PLACE}IMG${i}${PLACE}`, "g"), protectedParts[i]);
}

const fm =
  locale === "fr"
    ? {
        title: "Comment crocheter un sac à cordon (toute taille)",
        description:
          "Une même base ronde pour chaque sac à cordon : bourse, sachet à bonbons, citrouille bombée. Œillets, cordons et dimensionnement. Termes US.",
        tags: '["sac à cordon", "bourse", "œillet", "débutant", "comment faire"]',
        glance: `  time: "Base plate, tube, tour d'œillets, cordon"
  size: "Toute taille, selon la largeur de base voulue"
  yarn: "Coton worsted lisse"
  hook: "Le crochet qui donne un tissu ferme à votre échantillon"
  yardage: "Pesez la base et multipliez ; petits projets"`,
      }
    : {
        title: "Come fare un sacchetto a coulisse all'uncinetto (ogni misura)",
        description:
          "Un solo metodo a base tonda per ogni sacchetto a coulisse: borsellino, sacchetto caramelle, zucca bombata. Occhielli, cordoni e misure. Termini USA.",
        tags: '["sacchetto a coulisse", "borsellino", "occhielli", "principiante", "come fare"]',
        glance: `  time: "Base piatta, tubo, giro occhielli, cordino"
  size: "Ogni misura, in base alla larghezza del fondo"
  yarn: "Cotone worsted liscio"
  hook: "L'uncinetto che ti dà un tessuto firmo al tuo campione"
  yardage: "Pesa la base e moltiplica; progetti piccoli"`,
      };

body = body.replace(/^title:.*$/m, `title: "${fm.title}"`);
body = body.replace(/^description:.*$/m, `description: "${fm.description}"`);
body = body.replace(/^tags:.*$/m, `tags: ${fm.tags}`);
body = body.replace(/^glance:\n(?:  .+\n)+/m, `glance:\n${fm.glance}\n`);
if (!body.includes("translationOf:")) {
  body = body.replace(/^(draft: false)$/m, "$1\ntranslationOf: how-to-crochet-a-drawstring-bag");
}

const abbrRepl =
  locale === "fr"
    ? [
        [/\bsc2tog\b/g, "ms2ens"],
        [/\b2 sc in next\b/gi, "2 ms dans la suiv."],
        [/\b2 sc in each\b/gi, "2 ms dans chaque"],
        [/\bsc 7\b/g, "ms 7"],
        [/\bsc 4\b/g, "ms 4"],
        [/\bsc 3\b/g, "ms 3"],
        [/\bsc 2\b/g, "ms 2"],
        [/\bsc, ch 1, skip 1\b/gi, "ms, ml 1, sauter 1"],
        [/\bsc 4, ch 2, skip 2\b/gi, "ms 4, ml 2, sauter 2"],
        [/\bch-1 space\b/gi, "espace ml-1"],
        [/\bch-2 space\b/gi, "espace ml-2"],
        [/\bch 1\b/gi, "ml 1"],
        [/\bch 2\b/gi, "ml 2"],
        [/\bsingle crochet\b/gi, "maille serrée"],
        [/\bSingle crochet\b/g, "Maille serrée"],
        [/\bdouble crochet\b/gi, "bride"],
        [/\bDouble crochet\b/g, "Bride"],
        [/\bUS double crochet\b/gi, "bride US"],
        [/\bsc\b/g, "ms"],
        [/\bch\b/g, "ml"],
        [/\bRound (\d+)/g, "Tour $1"],
        [/\bEven rounds\b/g, "Tours réguliers"],
        [/\bEven round\b/g, "Tour régulier"],
        [/\bStage (\d+)/g, "Étape $1"],
        [/\bslip stitch\b/gi, "maille coulée"],
        [/\bMagic ring\b/gi, "anneau magique"],
      ]
    : [
        [/\bsc2tog\b/g, "mb2ins"],
        [/\b2 sc in next\b/gi, "2 mb nel succ."],
        [/\b2 sc in each\b/gi, "2 mb in ogni"],
        [/\bsc 7\b/g, "mb 7"],
        [/\bsc 4\b/g, "mb 4"],
        [/\bsc 3\b/g, "mb 3"],
        [/\bsc 2\b/g, "mb 2"],
        [/\bsc, ch 1, skip 1\b/gi, "mb, cat 1, salta 1"],
        [/\bsc 4, ch 2, skip 2\b/gi, "mb 4, cat 2, salta 2"],
        [/\bch-1 space\b/gi, "spazio cat-1"],
        [/\bch-2 space\b/gi, "spazio cat-2"],
        [/\bch 1\b/gi, "cat 1"],
        [/\bch 2\b/gi, "cat 2"],
        [/\bsingle crochet\b/gi, "maglia bassa"],
        [/\bSingle crochet\b/g, "Maglia bassa"],
        [/\bdouble crochet\b/gi, "maglia alta lunga"],
        [/\bDouble crochet\b/g, "Maglia alta lunga"],
        [/\bUS double crochet\b/gi, "maglia alta lunga USA"],
        [/\bsc\b/g, "mb"],
        [/\bch\b/g, "cat"],
        [/\bRound (\d+)/g, "Giro $1"],
        [/\bEven rounds\b/g, "Giri uniformi"],
        [/\bEven round\b/g, "Giro uniforme"],
        [/\bStage (\d+)/g, "Fase $1"],
        [/\bslip stitch\b/gi, "punto bassissimo"],
        [/\bMagic ring\b/gi, "anello magico"],
      ];

for (const [re, rep] of abbrRepl) {
  body = body.replace(re, rep);
}

writeFileSync(out, body, "utf8");
console.log("Wrote", out, "lines", body.split("\n").length);
