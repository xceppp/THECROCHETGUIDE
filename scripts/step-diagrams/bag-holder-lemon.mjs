/**
 * Diagrams for the pale-yellow lemon mesh plastic bag holder.
 * Counts match the article: 42-st circumference, oval front opening, mesh body, dual straps, lemons.
 *   node scripts/step-diagrams/bag-holder-lemon.mjs
 */
import { writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const __dir = dirname(fileURLToPath(import.meta.url));
const outDir = join(__dir, "../../public/diagrams");

const W = 480;
const C = {
  paper: "#fdfaf6",
  deep: "#f6efe6",
  ink: "#2f2a26",
  soft: "#6d635a",
  faint: "#9a9088",
  yellow: "#e8d59a",
  yellowDeep: "#d4bc6a",
  lemon: "#f0c83a",
  leaf: "#7d8b72",
  rule: "#e6ddd1",
  terra: "#b0604a",
};

const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

function wrap(text, size, width) {
  const max = Math.max(8, Math.floor(width / (size * 0.5)));
  const words = String(text).split(/\s+/);
  const lines = [];
  let line = "";
  for (const word of words) {
    if ((line + " " + word).trim().length > max && line) {
      lines.push(line);
      line = word;
    } else line = (line + " " + word).trim();
  }
  if (line) lines.push(line);
  return lines;
}

function text(x, y, str, { size = 22, fill = C.ink, anchor = "start", weight = "normal", width = W - 2 * x } = {}) {
  const lines = wrap(str, size, weight === "bold" ? width * 0.88 : width * 0.96);
  const out = lines
    .map(
      (l, i) =>
        `<text x="${x}" y="${y + i * size * 1.25}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight !== "normal" ? ` font-weight="${weight}"` : ""}>${esc(l)}</text>`,
    )
    .join("");
  return { svg: out, height: lines.length * size * 1.25 };
}

function frame(title, desc, body, height) {
  return `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${Math.ceil(height)}" role="img">
<title>${esc(title)}</title>
<desc>${esc(desc)}</desc>
<rect width="${W}" height="${Math.ceil(height)}" fill="${C.paper}"/>
<style>text{font-family:Georgia,"Times New Roman",serif}</style>
${body}
</svg>
`;
}

function heading(step, title, y = 16) {
  const badge = step
    ? `<circle cx="36" cy="${y + 20}" r="20" fill="${C.terra}"/><text x="36" y="${y + 28}" font-size="22" fill="#fff" text-anchor="middle" font-weight="bold">${esc(step)}</text>`
    : "";
  const t = text(step ? 66 : 20, y + 28, title, { size: 24, weight: "bold", width: W - (step ? 86 : 40) });
  return { svg: badge + t.svg, y: y + Math.max(44, t.height + 12) };
}

function write(file, svg) {
  writeFileSync(join(outDir, file), svg);
  console.log(file);
}

/** Side schematic with labeled heights from the article arithmetic. */
function fullConstruction() {
  const h = heading(null, "Finished holder dimensions");
  let y = h.y + 8;
  const body = `
${h.svg}
<rect x="150" y="${y}" width="180" height="280" rx="20" fill="${C.yellow}" stroke="${C.ink}" stroke-width="2"/>
<rect x="150" y="${y}" width="180" height="28" fill="${C.yellowDeep}" stroke="${C.ink}" stroke-width="2"/>
<path d="M210 ${y} L210 ${y - 55} L270 ${y - 55} L270 ${y}" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
<ellipse cx="240" cy="${y + 230}" rx="38" ry="18" fill="${C.paper}" stroke="${C.ink}" stroke-width="3"/>
<ellipse cx="210" cy="${y + 100}" rx="14" ry="18" fill="${C.lemon}" stroke="${C.ink}" stroke-width="1.5"/>
<ellipse cx="265" cy="${y + 145}" rx="12" ry="16" fill="${C.lemon}" stroke="${C.ink}" stroke-width="1.5"/>
<ellipse cx="285" cy="${y + 160}" rx="12" ry="16" fill="${C.lemon}" stroke="${C.ink}" stroke-width="1.5"/>
<path d="M210 ${y + 84} q-8 -10 -2 -18" fill="none" stroke="${C.leaf}" stroke-width="3"/>
<path d="M270 ${y + 128} q-6 -8 0 -14" fill="none" stroke="${C.leaf}" stroke-width="3"/>
<line x1="340" y1="${y}" x2="380" y2="${y}" stroke="${C.terra}" stroke-width="2"/>
<line x1="340" y1="${y + 280}" x2="380" y2="${y + 280}" stroke="${C.terra}" stroke-width="2"/>
<line x1="370" y1="${y}" x2="370" y2="${y + 280}" stroke="${C.terra}" stroke-width="2"/>
${text(390, y + 140, "About 35 to 38 cm body height", { size: 20, width: 80 }).svg}
${text(20, y + 310, "Flat width about 15 cm at 42 stitches. Oval opening near the lower front.", { size: 20, width: 440 }).svg}
`;
  write("bag-holder-full-construction.svg", frame("Finished holder dimensions", "Side view of the pale yellow mesh bag holder with dual straps, front oval opening, and lemon appliques. Heights are from the stated gauge, not a weighed sample.", body, y + 360));
}

function gauge() {
  const h = heading("1", "Gauge for solid fabric");
  let y = h.y + 10;
  let grid = "";
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 14; c++) {
      const x = 40 + c * 28;
      const yy = y + r * 24;
      grid += `<rect x="${x}" y="${yy}" width="26" height="22" rx="3" fill="${r % 2 === c % 2 ? C.yellow : C.yellowDeep}" stroke="${C.ink}" stroke-width="1"/>`;
    }
  }
  const cap = text(40, y + 220, "14 single crochet stitches and 16 rows for about 10 by 10 centimeters.", { size: 20, width: 400 });
  write(
    "bag-holder-step-01.svg",
    frame(
      "Gauge for solid fabric",
      "Gauge reminder: fourteen single crochet stitches and sixteen rows for about 10 by 10 centimeters in pale yellow cotton.",
      `${h.svg}${grid}${cap.svg}`,
      y + 260,
    ),
  );
}

function meshChart() {
  const h = heading("2", "Square mesh stitch");
  let y = h.y + 8;
  let mesh = "";
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 7; c++) {
      const x = 50 + c * 54;
      const yy = y + r * 40;
      mesh += `<line x1="${x}" y1="${yy}" x2="${x}" y2="${yy + 28}" stroke="${C.ink}" stroke-width="3"/>`;
      mesh += `<line x1="${x}" y1="${yy + 28}" x2="${x + 40}" y2="${yy + 28}" stroke="${C.faint}" stroke-width="2" stroke-dasharray="4 4"/>`;
      mesh += `<text x="${x + 6}" y="${yy + 20}" font-size="20" fill="${C.soft}">dc</text>`;
      mesh += `<text x="${x + 24}" y="${yy + 10}" font-size="20" fill="${C.faint}">ch</text>`;
    }
  }
  const cap = text(40, y + 230, "Repeat: double crochet, chain 1, skip 1. Twenty-one mesh spaces around.", { size: 20, width: 400 });
  write(
    "bag-holder-step-02.svg",
    frame(
      "Square mesh stitch",
      "Square mesh chart: double crochet, chain one, skip one, repeated around forty-two stitches for twenty-one mesh spaces.",
      `${h.svg}${mesh}${cap.svg}`,
      y + 280,
    ),
  );
}

function bottomIncreases() {
  const h = heading("3", "Bottom bowl increases");
  let y = h.y + 4;
  const rings = [
    { r: 18, n: 6 },
    { r: 36, n: 12 },
    { r: 54, n: 18 },
    { r: 72, n: 24 },
    { r: 90, n: 30 },
    { r: 108, n: 36 },
    { r: 126, n: 42 },
  ];
  let dots = `<circle cx="240" cy="${y + 150}" r="8" fill="${C.yellowDeep}"/>`;
  for (const ring of rings) {
    for (let i = 0; i < Math.min(ring.n, 24); i++) {
      const a = (i / Math.min(ring.n, 24)) * Math.PI * 2 - Math.PI / 2;
      const x = 240 + Math.cos(a) * ring.r;
      const yy = y + 150 + Math.sin(a) * ring.r * 0.72;
      dots += `<circle cx="${x.toFixed(1)}" cy="${yy.toFixed(1)}" r="4" fill="${C.yellow}" stroke="${C.ink}" stroke-width="1"/>`;
    }
  }
  const cap = text(40, y + 300, "Rounds 1 to 7: 6, 12, 18, 24, 30, 36, then 42 stitches.", { size: 20, width: 400 });
  write(
    "bag-holder-step-03.svg",
    frame(
      "Bottom bowl increases",
      "Increase path from a six-stitch ring to forty-two stitches over seven rounds for the solid bottom bowl.",
      `${h.svg}${dots}${cap.svg}`,
      y + 340,
    ),
  );
}

function ovalOpening() {
  const h = heading("4", "Front oval opening");
  let y = h.y + 10;
  const body = `
${h.svg}
<rect x="90" y="${y}" width="300" height="160" rx="16" fill="${C.yellow}" stroke="${C.ink}" stroke-width="2"/>
<ellipse cx="240" cy="${y + 100}" rx="70" ry="28" fill="${C.paper}" stroke="${C.ink}" stroke-width="4"/>
<line x1="170" y1="${y + 100}" x2="310" y2="${y + 100}" stroke="${C.terra}" stroke-width="2" stroke-dasharray="6 4"/>
${text(40, y + 190, "Skip 12 stitches at the front and chain 12 across for 8 rounds.", { size: 20, width: 400 }).svg}
${text(40, y + 230, "Opening about 8.5 cm wide and 5 cm tall at the sample gauge.", { size: 20, width: 400 }).svg}
`;
  write(
    "bag-holder-step-04.svg",
    frame(
      "Front oval opening",
      "Lower front oval: skip twelve stitches and chain twelve across for eight rounds, about 8.5 by 5 centimeters at the sample gauge.",
      body,
      y + 280,
    ),
  );
}

function reinforceOval() {
  const h = heading("5", "Reinforce the oval");
  let y = h.y + 10;
  const body = `
${h.svg}
<ellipse cx="240" cy="${y + 90}" rx="90" ry="40" fill="none" stroke="${C.yellowDeep}" stroke-width="14"/>
<ellipse cx="240" cy="${y + 90}" rx="90" ry="40" fill="none" stroke="${C.ink}" stroke-width="2"/>
${text(60, y + 170, "Work one round of single crochet evenly around the oval edge.", { size: 20, width: 360 }).svg}
${text(60, y + 210, "About 40 stitches around keeps the rim from stretching.", { size: 20, width: 360 }).svg}
`;
  write(
    "bag-holder-step-05.svg",
    frame(
      "Reinforce the oval",
      "Single crochet reinforcement around the oval dispensing opening, about forty stitches.",
      body,
      y + 260,
    ),
  );
}

function meshBody() {
  const h = heading("6", "Mesh body height");
  let y = h.y + 8;
  let rows = "";
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 10; c++) {
      const x = 60 + c * 36;
      const yy = y + r * 28;
      rows += `<rect x="${x}" y="${yy}" width="20" height="22" fill="none" stroke="${C.ink}" stroke-width="2"/>`;
    }
  }
  const cap = text(40, y + 250, "Sixteen mesh rounds at 21 spaces. About 20 cm of open body.", { size: 20, width: 400 });
  write(
    "bag-holder-step-06.svg",
    frame(
      "Mesh body height",
      "Sixteen square-mesh rounds with twenty-one spaces each for about twenty centimeters of body height.",
      `${h.svg}${rows}${cap.svg}`,
      y + 290,
    ),
  );
}

function topRim() {
  const h = heading("7", "Solid top rim");
  let y = h.y + 10;
  const body = `
${h.svg}
<rect x="80" y="${y + 40}" width="320" height="70" rx="8" fill="${C.yellow}" stroke="${C.ink}" stroke-width="2"/>
<rect x="80" y="${y}" width="320" height="48" rx="6" fill="${C.yellowDeep}" stroke="${C.ink}" stroke-width="2"/>
${text(40, y + 140, "Five single-crochet rounds on all 42 stitches after the mesh.", { size: 20, width: 400 }).svg}
`;
  write(
    "bag-holder-step-07.svg",
    frame(
      "Solid top rim",
      "Five single crochet rounds on forty-two stitches form the firm top rim above the mesh.",
      body,
      y + 190,
    ),
  );
}

function straps() {
  const h = heading("8", "Two integrated straps");
  let y = h.y + 10;
  const body = `
${h.svg}
<rect x="100" y="${y + 80}" width="280" height="40" rx="6" fill="${C.yellowDeep}" stroke="${C.ink}" stroke-width="2"/>
<path d="M140 ${y + 80} V${y + 10} H200 V${y + 80}" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3"/>
<path d="M280 ${y + 80} V${y + 10} H340 V${y + 80}" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3"/>
<path d="M200 ${y + 10} Q240 ${y - 20} 280 ${y + 10}" fill="none" stroke="${C.ink}" stroke-width="4"/>
<circle cx="240" cy="${y - 8}" r="10" fill="#b08a4a" stroke="${C.ink}" stroke-width="1"/>
${text(40, y + 150, "Each strap: 6 single crochet across for about 22 rows.", { size: 20, width: 400 }).svg}
${text(40, y + 190, "Sew the strap tips together. Hang both over one cabinet knob.", { size: 20, width: 400 }).svg}
`;
  write(
    "bag-holder-step-08.svg",
    frame(
      "Two integrated straps",
      "Two six-stitch straps worked from opposite sides of the rim, tips sewn together to hang on one knob.",
      body,
      y + 240,
    ),
  );
}

function lemon() {
  const h = heading("9", "Dimensional lemon");
  let y = h.y + 8;
  const counts = [6, 12, 18, 18, 18, 12, 6];
  let rings = "";
  counts.forEach((n, i) => {
    const r = 16 + i * 14;
    rings += `<circle cx="180" cy="${y + 140}" r="${r}" fill="none" stroke="${C.lemon}" stroke-width="3"/>`;
    rings += `<text x="300" y="${y + 40 + i * 28}" font-size="20" fill="${C.ink}">R${i + 1}: ${n} sc</text>`;
  });
  const cap = text(40, y + 280, "Stuff lightly before the last decrease rounds. Make three lemons.", { size: 20, width: 400 });
  write(
    "bag-holder-step-09.svg",
    frame(
      "Dimensional lemon",
      "Amigurumi lemon: six to eighteen stitches, even rounds, then decrease and stuff. Make three.",
      `${h.svg}${rings}${cap.svg}`,
      y + 320,
    ),
  );
}

function leaf() {
  const h = heading("10", "Leaf");
  let y = h.y + 10;
  const body = `
${h.svg}
<path d="M120 ${y + 80} C160 ${y + 20} 220 ${y + 20} 260 ${y + 80} C220 ${y + 100} 160 ${y + 100} 120 ${y + 80} Z" fill="${C.leaf}" stroke="${C.ink}" stroke-width="2"/>
<line x1="120" y1="${y + 80}" x2="260" y2="${y + 80}" stroke="${C.ink}" stroke-width="2"/>
${text(40, y + 140, "Chain 8. Slip stitch, single, half double, double, half double, single, slip stitch.", { size: 20, width: 400 }).svg}
${text(40, y + 180, "Make five or six leaves. Sew to the lemon tops with green yarn.", { size: 20, width: 400 }).svg}
`;
  write(
    "bag-holder-step-10.svg",
    frame(
      "Leaf",
      "Leaf worked on a chain of eight with slip stitch, single, half double, and double crochet.",
      body,
      y + 230,
    ),
  );
}

function placement() {
  const h = heading("11", "Lemon placement");
  let y = h.y + 10;
  const body = `
${h.svg}
<rect x="160" y="${y}" width="160" height="240" rx="18" fill="${C.yellow}" stroke="${C.ink}" stroke-width="2"/>
<ellipse cx="220" cy="${y + 70}" rx="16" ry="22" fill="${C.lemon}" stroke="${C.ink}" stroke-width="1.5"/>
<ellipse cx="250" cy="${y + 140}" rx="14" ry="20" fill="${C.lemon}" stroke="${C.ink}" stroke-width="1.5"/>
<ellipse cx="275" cy="${y + 155}" rx="14" ry="20" fill="${C.lemon}" stroke="${C.ink}" stroke-width="1.5"/>
<ellipse cx="240" cy="${y + 200}" rx="36" ry="16" fill="${C.paper}" stroke="${C.ink}" stroke-width="2"/>
${text(40, y + 270, "One lemon upper front. Pair lower on the right above the oval.", { size: 20, width: 400 }).svg}
`;
  write(
    "bag-holder-step-11.svg",
    frame(
      "Lemon placement",
      "Front placement: one lemon high, a pair lower on the right, above the oval opening.",
      body,
      y + 310,
    ),
  );
}

function bagFlow() {
  const h = heading("12", "Load and dispense");
  let y = h.y + 10;
  const body = `
${h.svg}
<rect x="160" y="${y + 30}" width="160" height="200" rx="18" fill="${C.yellow}" stroke="${C.ink}" stroke-width="2"/>
<path d="M200 ${y + 20} L240 ${y} L280 ${y + 20}" fill="none" stroke="${C.terra}" stroke-width="3" marker-end="url(#ah)"/>
<defs><marker id="ah" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="${C.terra}"/></marker></defs>
<ellipse cx="240" cy="${y + 180}" rx="40" ry="16" fill="${C.paper}" stroke="${C.ink}" stroke-width="2"/>
<path d="M280 ${y + 180} L330 ${y + 200}" fill="none" stroke="${C.terra}" stroke-width="3"/>
${text(40, y + 260, "Bags enter at the open top. Pull one bag through the front oval.", { size: 20, width: 400 }).svg}
`;
  write(
    "bag-holder-step-12.svg",
    frame(
      "Load and dispense",
      "Bags load through the top opening and leave through the lower front oval opening.",
      body,
      y + 310,
    ),
  );
}

function roundMap() {
  const h = heading(null, "Round map");
  let y = h.y + 6;
  const rows = [
    ["1 to 7", "Solid increases to 42"],
    ["8 to 11", "Solid wall, 42 sc"],
    ["12 to 19", "Oval opening rounds"],
    ["20 to 22", "Solid above opening"],
    ["23 to 38", "Mesh body, 16 rounds"],
    ["39 to 43", "Solid top rim"],
    ["Straps", "6 sc by 22 rows each"],
  ];
  let table = "";
  rows.forEach((row, i) => {
    const yy = y + i * 36;
    table += `<rect x="40" y="${yy}" width="400" height="32" fill="${i % 2 ? C.deep : C.paper}" stroke="${C.rule}"/>`;
    table += `<text x="52" y="${yy + 22}" font-size="20" fill="${C.ink}">${esc(row[0])}</text>`;
    table += `<text x="180" y="${yy + 22}" font-size="20" fill="${C.soft}">${esc(row[1])}</text>`;
  });
  write(
    "bag-holder-step-13.svg",
    frame(
      "Round map",
      "Round map from bottom increases through oval, mesh, rim, and straps.",
      `${h.svg}${table}`,
      y + rows.length * 36 + 30,
    ),
  );
}

function install() {
  const h = heading(null, "Safe hang");
  let y = h.y + 10;
  const body = `
${h.svg}
<rect x="80" y="${y}" width="320" height="40" fill="${C.deep}" stroke="${C.ink}"/>
<circle cx="240" cy="${y + 50}" r="12" fill="#b08a4a"/>
<path d="M200 ${y + 70} V${y + 110} H280 V${y + 70}" fill="${C.yellow}" stroke="${C.ink}" stroke-width="3"/>
<rect x="160" y="${y + 110}" width="160" height="140" rx="16" fill="${C.yellow}" stroke="${C.ink}" stroke-width="2"/>
${text(40, y + 280, "Use a fixed cabinet knob. Keep plastic bags away from children and pets.", { size: 20, width: 400 }).svg}
`;
  write(
    "bag-holder-install.svg",
    frame(
      "Safe hang",
      "Hang the joined straps on a fixed cabinet knob with room to load at the top and pull at the oval.",
      body,
      y + 330,
    ),
  );
}

function tension() {
  const h = heading(null, "Check flat width");
  let y = h.y + 10;
  const body = `
${h.svg}
<rect x="100" y="${y}" width="280" height="120" rx="12" fill="${C.yellow}" stroke="${C.ink}" stroke-width="2"/>
<line x1="100" y1="${y + 140}" x2="380" y2="${y + 140}" stroke="${C.terra}" stroke-width="2"/>
${text(140, y + 170, "About 15 cm flat", { size: 22, width: 220 }).svg}
${text(40, y + 210, "Measure the same flat width after the solid wall and after the mesh.", { size: 20, width: 400 }).svg}
`;
  write(
    "bag-holder-tension.svg",
    frame(
      "Check flat width",
      "Measure flat width near fifteen centimeters after the solid wall and again after the mesh.",
      body,
      y + 260,
    ),
  );
}

fullConstruction();
gauge();
meshChart();
bottomIncreases();
ovalOpening();
reinforceOval();
meshBody();
topRim();
straps();
lemon();
leaf();
placement();
bagFlow();
roundMap();
install();
tension();

// Final assembly checklist diagram (replaces legacy 900-wide step-14).
{
  const h = heading("14", "Final assembly check");
  let y = h.y + 10;
  const body = `
${h.svg}
<rect x="160" y="${y}" width="160" height="220" rx="18" fill="${C.yellow}" stroke="${C.ink}" stroke-width="2"/>
<path d="M200 ${y} V${y - 40} H280 V${y}" fill="none" stroke="${C.ink}" stroke-width="5"/>
<ellipse cx="240" cy="${y + 180}" rx="36" ry="14" fill="${C.paper}" stroke="${C.ink}" stroke-width="2"/>
<ellipse cx="220" cy="${y + 70}" rx="14" ry="18" fill="${C.lemon}" stroke="${C.ink}" stroke-width="1.5"/>
${text(40, y + 250, "Bowl closed. Oval reinforced. Mesh even. Rim firm. Straps joined. Lemons sewn.", { size: 20, width: 400 }).svg}
`;
  write(
    "bag-holder-step-14.svg",
    frame(
      "Final assembly check",
      "Final check: closed bowl, reinforced oval, even mesh, firm rim, joined straps, and sewn lemons.",
      body,
      y + 300,
    ),
  );
}

console.log("bag-holder lemon diagrams written");
