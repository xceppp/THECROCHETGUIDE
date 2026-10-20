/**
 * Translate plastic bag holder EN → es/fr/it (full body via chunked MT + manual frontmatter).
 * Run: node scripts/translate-plastic-bag-holder-i18n.mjs es|fr|it
 */
import { readFileSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { join } from "node:path";

const locale = process.argv[2];
if (!locale || !["es", "fr", "it"].includes(locale)) {
  console.error("Usage: node scripts/translate-plastic-bag-holder-i18n.mjs es|fr|it");
  process.exit(1);
}

const slug = "how-to-crochet-a-plastic-bag-holder";
const root = join(import.meta.dirname, "..");
const src = join(root, `src/content/posts/${slug}.md`);
const out = join(root, `src/content/i18n/${locale}/${slug}.md`);

const en = readFileSync(src, "utf8");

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
target = {"es": "spanish", "fr": "french", "it": "italian"}[locale]
tr = GoogleTranslator(source="en", target=target)

def translate_batch(texts):
    out = []
    for i, t in enumerate(texts):
        t = t.strip()
        if not t:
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
                time.sleep(1.5 * (attempt + 1))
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
  } else if (line.startsWith("## ") || line.startsWith("### ") || line.startsWith("---")) {
    if (buf.length) {
      chunks.push(buf.join("\n"));
      buf = [];
    }
    buf.push(line);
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
  body = body.replace(new RegExp(`${PLACE}[FID]${i}${PLACE}`, "g"), protectedParts[i]);
}

const patches = {
  es: {
    title: "Cómo tejer un dispensador colgante de bolsas plásticas para la cocina",
    description:
      "Dispensador de bolsas de supermercado en malla cuadrada amarillo pálido, con óvalo frontal, dos correas colgantes y tres limones 3D. Tutorial completo punto por punto con diagramas.",
    tags: '["dispensador bolsas plásticas", "crochet cocina", "organizador bolsas", "limón crochet", "organizador colgante"]',
    quickAnswer:
      "Trabaja un tubo de malla amarillo pálido de 48 puntos con bandas sólidas, deja un óvalo frontal reforzado cerca de la base, añade dos correas integradas que se unen en un solo pomo, y cose tres limones rellenos con hojas verde-salvia. Las bolsas entran por arriba y salen por el óvalo. Los tamaños salen de la tensión indicada.",
    glance: {
      time: "Varias horas de crochet, luego coser limones y correas",
      size: "Unos 33–36 cm de alto y 15 cm plano a la tensión del ejemplo",
      yarn: "Algodón worsted amarillo pálido, amarillo limón y verde-salvia",
      hook: "5,0 mm, o el gancho que coincida con la tensión",
      yardage: "Estimación de compra 160–220 g total, no una muestra pesada",
    },
  },
  fr: {
    title: "Comment crocheter un distributeur suspendu de sacs plastiques pour la cuisine",
    description:
      "Distributeur de sacs courses en maille carrée jaune pâle, ouverture ovale avant, deux sangles suspendues et trois citrons 3D. Tutoriel complet maille par maille avec diagrammes.",
    tags: '["distributeur sacs plastiques", "crochet cuisine", "sacs courses", "citron crochet", "organisateur suspendu"]',
    quickAnswer:
      "Travaillez un tube en maille jaune pâle de 48 mailles avec bandes solides, laissez un ovale avant renforcé près du bas, ajoutez deux sangles intégrées qui se rejoignent sur un seul bouton, puis cousez trois citrons rembourrés avec feuilles vert sauge. Les sacs entrent par le haut et sortent par l’ovale. Les tailles viennent du gauge indiqué.",
    glance: {
      time: "Plusieurs heures de crochet, puis couture des citrons et sangles",
      size: "Environ 33–36 cm de haut et 15 cm à plat au gauge de l’exemple",
      yarn: "Coton worsted jaune pâle, jaune citron et vert sauge",
      hook: "5,0 mm, ou le crochet qui correspond au gauge",
      yardage: "Estimation d’achat 160–220 g au total, pas un échantillon pesé",
    },
  },
  it: {
    title: "Come lavorare a uncinetto un dispensatore sospeso per sacchetti di plastica da cucina",
    description:
      "Dispensatore per sacchetti della spesa a rete quadrata giallo pallido, apertura ovale frontale, due cinghie sospese e tre limoni 3D. Tutorial completo punto per punto con diagrammi.",
    tags: '["dispensatore sacchetti plastica", "uncinetto cucina", "sacchetti spesa", "limone uncinetto", "organizer sospeso"]',
    quickAnswer:
      "Lavora un tubo a rete giallo pallido da 48 punti con fasce solide, lascia un ovale frontale rinforzato vicino al fondo, aggiungi due cinghie integrate che si incontrano su una sola pomello, poi cuci tre limoni imbottiti con foglie verde-salvia. I sacchetti entrano dall’alto e escono dall’ovale. Le misure derivano dal campione indicato.",
    glance: {
      time: "Diverse ore di uncinetto, poi cucitura di limoni e cinghie",
      size: "Circa 33–36 cm di altezza e 15 cm piatti al campione dell’esempio",
      yarn: "Cotone worsted giallo pallido, giallo limone e verde-salvia",
      hook: "5,0 mm, o l’uncinetto che corrisponde al campione",
      yardage: "Stima d’acquisto 160–220 g totali, non un campione pesato",
    },
  },
};

const p = patches[locale];
body = body.replace(/^title:.*$/m, `title: "${p.title}"`);
body = body.replace(/^description:.*$/m, `description: "${p.description}"`);
body = body.replace(/^tags:.*$/m, `tags: ${p.tags}`);
body = body.replace(/^quickAnswer:.*$/m, `quickAnswer: "${p.quickAnswer}"`);
body = body.replace(
  /^glance:\n([\s\S]*?)^---$/m,
  `glance:\n  time: "${p.glance.time}"\n  size: "${p.glance.size}"\n  yarn: "${p.glance.yarn}"\n  hook: "${p.glance.hook}"\n  yardage: "${p.glance.yardage}"\n---`,
);
if (!body.includes("translationOf:")) {
  body = body.replace(/^(draft: false)$/m, `$1\ntranslationOf: ${slug}`);
}

/** Translate image alt/caption in protected parts was skipped — patch common alts in body */
const altPatches = {
  es: [
    [
      'alt="Pale buttercream yellow crochet mesh bag holder with dual straps on a wooden knob, front oval opening, and three 3D lemon appliqués with sage-olive leaves"',
      'alt="Dispensador de malla amarillo crema con dos correas en pomo de madera, óvalo frontal y tres limones 3D con hojas verde-salvia"',
    ],
    [
      '"Illustration. Finished dual-strap front-oval lemon mesh holder."',
      '"Ilustración. Dispensador de malla con dos correas, óvalo frontal y limones terminado."',
    ],
  ],
};

for (const [from, to] of altPatches[locale] ?? []) {
  body = body.replace(from, to);
}

const abbrRepl =
  locale === "es"
    ? [
        [/\bMagic ring\b/gi, "Anillo mágico"],
        [/\bMR\b/g, "AM"],
        [/\bsc2tog\b/g, "pb2j"],
        [/\bsc\b/g, "pb"],
        [/\bhdc\b/g, "mb"],
        [/\bdc\b/g, "pa"],
        [/\bsl st\b/gi, "p. desl."],
        [/\bch\b/g, "cad"],
        [/\binc\b/g, "aum"],
        [/\bdec\b/g, "dis"],
        [/\brnd\b/gi, "vuelta"],
        [/\bRound (\d+)/g, "Vuelta $1"],
        [/\bRounds (\d+)/g, "Vueltas $1"],
        [/\bStep (\d+)/g, "Paso $1"],
        [/\bColor A\b/g, "Color A"],
        [/\bColor B\b/g, "Color B"],
        [/\bColor C\b/g, "Color C"],
        [/\bCheckpoint:/g, "**Control:**"],
        [/\bU\.S\./g, "EE.UU."],
        [/\bU\.S\b/g, "EE.UU."],
      ]
    : locale === "fr"
      ? [
          [/\bMagic ring\b/gi, "Anneau magique"],
          [/\bMR\b/g, "AM"],
          [/\bsc2tog\b/g, "ms2ens"],
          [/\bsc\b/g, "ms"],
          [/\bhdc\b/g, "m.b."],
          [/\bdc\b/g, "br"],
          [/\bsl st\b/gi, "m. coulée"],
          [/\bch\b/g, "ml"],
          [/\binc\b/g, "augm"],
          [/\bdec\b/g, "dim"],
          [/\brnd\b/gi, "tour"],
          [/\bRound (\d+)/g, "Tour $1"],
          [/\bRounds (\d+)/g, "Tours $1"],
          [/\bStep (\d+)/g, "Étape $1"],
          [/\bCheckpoint:/g, "**Point de contrôle :**"],
          [/\bU\.S\./g, "US"],
        ]
      : [
          [/\bMagic ring\b/gi, "Anello magico"],
          [/\bMR\b/g, "AM"],
          [/\bsc2tog\b/g, "mb2ins"],
          [/\bsc\b/g, "mb"],
          [/\bhdc\b/g, "m.a."],
          [/\bdc\b/g, "m.a.l."],
          [/\bsl st\b/gi, "p.biss."],
          [/\bch\b/g, "cat"],
          [/\binc\b/g, "aum"],
          [/\bdec\b/g, "dim"],
          [/\brnd\b/gi, "giro"],
          [/\bRound (\d+)/g, "Giro $1"],
          [/\bRounds (\d+)/g, "Giri $1"],
          [/\bStep (\d+)/g, "Passo $1"],
          [/\bCheckpoint:/g, "**Controllo:**"],
          [/\bU\.S\./g, "USA"],
        ];

for (const [re, rep] of abbrRepl) {
  body = body.replace(re, rep);
}

/** Fix over-replacement in frontmatter keys */
body = body.replace(/^pubDate:/m, "pubDate:");
body = body.replace(/^updatedDate:/m, "updatedDate:");

writeFileSync(out, body, "utf8");
console.log("Wrote", out, "lines", body.split("\n").length);
