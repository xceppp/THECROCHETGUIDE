/**
 * Translate ES lipstick holder → FR / IT (from completed ES source).
 * node scripts/es-to-lipstick-fr-it.mjs fr
 * node scripts/es-to-lipstick-fr-it.mjs it
 */
import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { join } from "node:path";

const locale = process.argv[2];
if (!locale || !["fr", "it"].includes(locale)) {
  console.error("Usage: node scripts/es-to-lipstick-fr-it.mjs fr|it");
  process.exit(1);
}

const root = join(import.meta.dirname, "..");
const esPath = join(root, "src/content/i18n/es/how-to-crochet-a-lipstick-holder.md");
const outPath = join(root, `src/content/i18n/${locale}/how-to-crochet-a-lipstick-holder.md`);
let text = readFileSync(esPath, "utf8");

const fmMatch = text.match(/^---[\s\S]*?---\n/);
const fm = fmMatch?.[0] ?? "";
const body = text.slice(fm.length);
const sections = body.split(/(?=^## )/m);
const py = `
import json, sys, time, re
from deep_translator import GoogleTranslator

locale = sys.argv[1]
sections = json.loads(sys.stdin.read())
target = "french" if locale == "fr" else "italian"
tr = GoogleTranslator(source="es", target=target)

def translate(s):
    s = s.strip()
    if not s:
        return s
    if s.startswith("---"):
        return s
    for attempt in range(8):
        try:
            return tr.translate(s)
        except Exception:
            time.sleep(1.2 * (attempt + 1))
    return s

out = []
for i, sec in enumerate(sections):
    out.append(translate(sec))
    if i % 2 == 1:
        time.sleep(0.4)
print(json.dumps(out))
`;

const proc = spawnSync("python", ["-c", py, locale], {
  input: JSON.stringify(sections),
  encoding: "utf8",
  maxBuffer: 50 * 1024 * 1024,
});
if (proc.status !== 0) {
  console.error(proc.stderr || proc.stdout);
  process.exit(1);
}
const translatedBody = JSON.parse(proc.stdout).join("");
text = fm + translatedBody;

const fr = {
  title: "Comment crocheter un étui pour rouge à lèvres",
  description:
    "Une petite manche ouverte pour un rouge à lèvres, à la taille de votre tube. Termes US, coton DK, 18 mailles comme compte de départ.",
  tags: '["étui rouge à lèvres", "porteclefs", "débutant", "coton", "restes de fil"]',
  quickAnswer:
    "Une manche ouverte en ms avec une lanière pliée. La base de 18 mailles est un compte de départ. Les tailles viennent des comptes, pas d’un échantillon fini ; vérifiez la base sur votre rouge à lèvres avant de monter le tube.",
  glance: `  time: "Un tube court, puis une lanière pliée"
  size: "À la taille du rouge à lèvres fermé que vous avez"
  yarn: "Coton DK, ou un fil ferme d’épaisseur similaire"
  hook: "3,0 mm pour commencer, puis le crochet qui correspond à votre tissu"
  yardage: "Non pesé. Une petite pelote de restes."`,
  repl: [
    [/punto bajo/gi, "maille serrée"],
    [/puntos bajos/gi, "mailles serrées"],
    [/Punto bajo/g, "Ms"],
    [/punto deslizado/gi, "maille coulée"],
    [/\bp\.desl\b/g, "m. coulée"],
    [/\bpb\b/g, "ms"],
    [/\bmp\b/g, "m.b."],
    [/\bcad\b/gi, "ml"],
    [/\baum\b/g, "augm"],
    [/solo hebra trasera/gi, "brin arrière uniquement"],
    [/\bHT\b/g, "BA"],
    [/\bVuelta\b/g, "Tour"],
    [/\bV \b/g, "T "],
    [/\bFila\b/g, "Rang"],
    [/\bPaso\b/g, "Étape"],
    [/Anillo mágico/g, "Anneau magique"],
    [/\bAM\b/g, "AM"],
    [/portarrollos/gi, "étui"],
    [/ganchillo/gi, "crochet"],
    [/Hebra sobre/gi, "Jeté"],
  ],
};

const it = {
  title: "Come fare un porta-rossetto all’uncinetto",
  description:
    "Una piccola custodia aperta per un rossetto, sulla misura del tubo che hai. Termini USA, cotone DK, 18 punti come conteggio iniziale.",
  tags: '["porta-rossetto", "portachiavi", "principiante", "cotone", "avanzi di filo"]',
  quickAnswer:
    "Una custodia aperta in mb con una cinghia piegata. La base di 18 punti è un conteggio di partenza. Le misure derivano dai conteggi, non da un campione finito; controlla la base sul tuo rossetto prima di lavorare il tubo.",
  glance: `  time: "Un tubo corto, poi una cinghia piegata"
  size: "Sulla misura del rossetto chiuso che hai"
  yarn: "Cotone DK, o un filo firmo di spessore simile"
  hook: "3,0 mm per iniziare, poi l’uncinetto che corrisponde al tuo tessuto"
  yardage: "Non pesato. Un gomitolo piccolo di avanzi."`,
  repl: [
    [/punto bajo/gi, "maglia bassa"],
    [/puntos bajos/gi, "maglie basse"],
    [/\bp\.desl\b/g, "p.biss."],
    [/\bpb\b/g, "mb"],
    [/\bmp\b/g, "m.a."],
    [/\bcad\b/gi, "cat"],
    [/\baum\b/g, "aum"],
    [/solo hebra trasera/gi, "solo filo posteriore"],
    [/\bHT\b/g, "FP"],
    [/\bVuelta\b/g, "Giro"],
    [/\bV \b/g, "G "],
    [/\bFila\b/g, "Fila"],
    [/\bPaso\b/g, "Passo"],
    [/Anillo mágico/g, "Anello magico"],
    [/portarrollos/gi, "porta-rossetto"],
    [/ganchillo/gi, "uncinetto"],
    [/Hebra sobre/gi, "Gettato"],
  ],
};

const cfg = locale === "fr" ? fr : it;
text = text.replace(/^title:.*$/m, `title: "${cfg.title}"`);
text = text.replace(/^description:.*$/m, `description: "${cfg.description}"`);
text = text.replace(/^tags:.*$/m, `tags: ${cfg.tags}`);
text = text.replace(/^quickAnswer:.*$/m, `quickAnswer: "${cfg.quickAnswer}"`);
text = text.replace(/^glance:\n(?:  .*\n)+/m, `glance:\n${cfg.glance}\n`);

for (const [re, rep] of cfg.repl) {
  text = text.replace(re, rep);
}

writeFileSync(outPath, text, "utf8");
console.log("Wrote", outPath, "lines", text.split("\n").length);
