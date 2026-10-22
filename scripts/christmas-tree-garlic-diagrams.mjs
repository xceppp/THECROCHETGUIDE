import fs from "node:fs";
import path from "node:path";
import { frame, text } from "./step-diagrams/lib.mjs";
import { GARLIC, validateGarlic } from "./christmas-tree-garlic-counts.mjs";

const errors = validateGarlic();
if (errors.length) {
  console.error(errors);
  process.exit(1);
}

const outDir = "public/images/christmas-tree-garlic-holder";
fs.mkdirSync(outDir, { recursive: true });

const ink = "#2f2a26";
const green = "#153C2D";
const red = "#A52D32";
const gold = "#D6AD55";
const soft = "#6d635a";

function write(name, svg) {
  fs.writeFileSync(path.join(outDir, name), svg);
  const h = svg.match(/viewBox="0 0 480 (\d+)"/)?.[1];
  console.log(name, h);
}

function meshRound() {
  const cx = 240;
  const cy = 250;
  const r = 118;
  let marks = "";
  for (let i = 0; i < 12; i++) {
    const a = ((i / 12) * Math.PI * 2) - Math.PI / 2;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    const x2 = cx + Math.cos(a) * (r - 28);
    const y2 = cy + Math.sin(a) * (r - 28);
    marks += `<line x1="${x.toFixed(1)}" y1="${y.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${green}" stroke-width="8" stroke-linecap="round"/>`;
    const lx = cx + Math.cos(a) * (r + 28);
    const ly = cy + Math.sin(a) * (r + 28);
    marks += `<text x="${lx.toFixed(1)}" y="${(ly + 7).toFixed(1)}" font-size="20" fill="${ink}" text-anchor="middle">${i + 1}</text>`;
  }
  const head = text(24, 40, "One mesh round: 12 posts", { size: 24, fill: green, weight: "bold", width: 430 });
  const note = text(24, 470, "Each repeat is 1 sc, ch 2, skip 2 chains. Twelve repeats use the 36-chain ring.", { size: 20, width: 430 });
  return frame(
    "Twelve mesh openings",
    "A round with 12 single-crochet posts and 12 chain-2 spaces.",
    `${head.svg}
<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${gold}" stroke-width="3" stroke-dasharray="10 8"/>
<circle cx="${cx}" cy="168" r="70" fill="none" stroke="${green}" stroke-width="2"/>
${marks}
<text x="240" y="164" font-size="20" fill="${green}" text-anchor="middle">12 sc posts</text>
<text x="240" y="192" font-size="20" fill="${soft}" text-anchor="middle">12 ch-2 spaces</text>
${note.svg}`,
    540,
  );
}

function rimCount() {
  const head = text(24, 40, "Rim conversion", { size: 24, fill: green, weight: "bold", width: 430 });
  const a = text(24, 100, "12 sc, one in each mesh post", { size: 22, width: 430 });
  const b = text(24, 150, "12 spaces x 2 sc = 24 sc", { size: 22, width: 430 });
  const c = text(24, 210, "12 + 24 = 36 sc", { size: 28, fill: red, weight: "bold", width: 430 });
  const d = text(24, 270, "Then two more rounds of 36 sc. The top stays open.", { size: 22, width: 430 });
  return frame(
    "Top rim count",
    "Twelve posts plus two single crochet in each of twelve spaces equals 36.",
    `${head.svg}${a.svg}${b.svg}<line x1="24" y1="190" x2="220" y2="190" stroke="${gold}" stroke-width="3"/>${c.svg}${d.svg}`,
    340,
  );
}

function scallop() {
  const head = text(24, 40, "One scallop uses 6 stitches", { size: 24, fill: green, weight: "bold", width: 430 });
  const boxes = ["skip 2", "5 dc", "skip 2", "sl st"].map((label, i) => {
    const x = 24 + i * 114;
    const fill = i === 1 ? green : i === 3 ? red : "#f6efe6";
    const color = i === 1 || i === 3 ? "#fff" : ink;
    return `<rect x="${x}" y="100" width="104" height="64" rx="8" fill="${fill}" stroke="${green}" stroke-width="2"/>
<text x="${x + 52}" y="140" font-size="20" fill="${color}" text-anchor="middle">${label}</text>`;
  }).join("");
  const rows = text(24, 200, "4 scallops: 24 stitches, chain 25. 5 scallops: 30 stitches, chain 31. 6 scallops: 36 stitches, chain 37.", { size: 22, width: 430 });
  return frame(
    "Scallop repeat",
    "Skip 2, five double crochet in the next stitch, skip 2, slip stitch. Repeat 4, 5, or 6 times.",
    `${head.svg}${boxes}${rows.svg}`,
    340,
  );
}

function star() {
  const head = text(24, 40, "Star: 10 sc, five points", { size: 24, fill: green, weight: "bold", width: 430 });
  const body = text(24, 100, "Magic ring, 10 sc. Each point: ch 4, sl st in the 2nd chain, sc, hdc, skip 1 center stitch, sl st in the next. Five points use 10 center stitches.", { size: 22, width: 430 });
  let pts = "";
  for (let i = 0; i < 5; i++) {
    const a = ((i / 5) * Math.PI * 2) - Math.PI / 2;
    const x = 240 + Math.cos(a) * 70;
    const y = 340 + Math.sin(a) * 70;
    pts += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="16" fill="${gold}"/>`;
  }
  return frame(
    "Five-point star",
    "Ten single crochet in the center. Each of five points uses two center stitches.",
    `${head.svg}${body.svg}<circle cx="240" cy="340" r="28" fill="${gold}" stroke="${green}" stroke-width="3"/>
<text x="240" y="348" font-size="20" fill="${ink}" text-anchor="middle">10</text>${pts}`,
    460,
  );
}

function assembly() {
  const head = text(24, 36, "Front stays open. Loop is in back.", { size: 22, fill: green, weight: "bold", width: 430 });
  const front = `<rect x="36" y="90" width="180" height="280" rx="16" fill="none" stroke="${green}" stroke-width="3"/>
<text x="126" y="130" font-size="20" fill="${ink}" text-anchor="middle">Front</text>
<text x="126" y="230" font-size="20" fill="${soft}" text-anchor="middle">open mesh</text>
<path d="M56 160 H196" stroke="${gold}" stroke-width="4"/>
<path d="M48 230 H204" stroke="${gold}" stroke-width="4"/>
<path d="M40 300 H212" stroke="${gold}" stroke-width="4"/>
<text x="126" y="350" font-size="20" fill="${red}" text-anchor="middle">drawcord</text>`;
  const back = `<rect x="260" y="90" width="180" height="280" rx="16" fill="none" stroke="${green}" stroke-width="3"/>
<text x="350" y="130" font-size="20" fill="${ink}" text-anchor="middle">Back</text>
<path d="M330 78 q20 -28 40 0" fill="none" stroke="${green}" stroke-width="4"/>
<text x="350" y="200" font-size="20" fill="${soft}" text-anchor="middle">loop, 6 sts apart</text>
<text x="350" y="250" font-size="20" fill="${ink}" text-anchor="middle">4, 5, then 6</text>
<text x="350" y="280" font-size="20" fill="${ink}" text-anchor="middle">scallops</text>`;
  return frame(
    "Assembly map",
    "Front mesh window stays open. Hanging loop is sewn on the back. Tiers are 4, 5, and 6 scallops.",
    `${head.svg}${front}${back}`,
    400,
  );
}

function sizeGuide() {
  const head = text(24, 40, "Targets, not a measured sample", { size: 24, fill: green, weight: "bold", width: 430 });
  const body = text(24, 100, "Pouch about 12 cm wide and 18 cm high. Hanging height about 24 to 27 cm with loop and star. Front window about 5 to 7 cm. Air moves through the mesh. These are design targets.", { size: 22, width: 430 });
  return frame(
    "Approximate size",
    "Design targets for width, height, and airflow. Not measurements of a finished sample.",
    `${head.svg}${body.svg}
<rect x="150" y="280" width="180" height="220" rx="12" fill="none" stroke="${green}" stroke-width="3"/>
<path d="M160 360 H320 M160 430 H320 M160 470 H320" stroke="${gold}" stroke-width="2" stroke-dasharray="6 6"/>
<text x="240" y="530" font-size="20" fill="${red}" text-anchor="middle">air through the mesh</text>`,
    560,
  );
}

write("mesh-round.svg", meshRound());
write("rim-count.svg", rimCount());
write("scallop-shell.svg", scallop());
write("star-stitches.svg", star());
write("assembly-map.svg", assembly());
write("size-guide.svg", sizeGuide());
console.log("counts ok", GARLIC.rimSc);
