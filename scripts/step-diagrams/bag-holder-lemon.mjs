/**
 * Diagrams for ONE model: pale-yellow mesh bag holder,
 * bottom pull opening, single hanging loop, two lemons.
 *   node scripts/step-diagrams/bag-holder-lemon.mjs
 */
import { writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const outDir = join(dirname(fileURLToPath(import.meta.url)), "../../public/diagrams");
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
  leaf: "#3d5c3a",
  rule: "#e6ddd1",
  terra: "#b0604a",
};

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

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

function fullConstruction() {
  const h = heading(null, "This model");
  let y = h.y + 8;
  const body = `
${h.svg}
<path d="M210 ${y} C180 ${y + 40} 160 ${y + 100} 160 ${y + 160} C160 ${y + 230} 190 ${y + 270} 240 ${y + 280} C290 ${y + 270} 320 ${y + 230} 320 ${y + 160} C320 ${y + 100} 300 ${y + 40} 270 ${y} Z" fill="${C.yellow}" stroke="${C.ink}" stroke-width="2"/>
<path d="M220 ${y} V${y - 50} H260 V${y}" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
<ellipse cx="240" cy="${y + 275}" rx="28" ry="14" fill="${C.paper}" stroke="${C.ink}" stroke-width="3"/>
<ellipse cx="200" cy="${y + 180}" rx="16" ry="22" fill="${C.lemon}" stroke="${C.ink}" stroke-width="1.5"/>
<ellipse cx="280" cy="${y + 180}" rx="16" ry="22" fill="${C.lemon}" stroke="${C.ink}" stroke-width="1.5"/>
<path d="M200 ${y + 160} q-10 -12 -2 -20" fill="none" stroke="${C.leaf}" stroke-width="3"/>
<path d="M280 ${y + 160} q10 -12 2 -20" fill="none" stroke="${C.leaf}" stroke-width="3"/>
${text(40, y + 310, "One loop. Two lemons. Bags pull from the bottom opening.", { size: 20, width: 400 }).svg}
${text(40, y + 350, "Body about 25 to 30 cm tall at the sample gauge.", { size: 20, width: 400 }).svg}
`;
  write(
    "bag-holder-full-construction.svg",
    frame(
      "This model",
      "Pale yellow mesh bag holder with one hanging loop, two lemon appliques, and a bottom pull opening.",
      body,
      y + 400,
    ),
  );
}

function gauge() {
  const h = heading("1", "Gauge for solid fabric");
  let y = h.y + 10;
  let grid = "";
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 14; c++) {
      grid += `<rect x="${40 + c * 28}" y="${y + r * 24}" width="26" height="22" rx="3" fill="${r % 2 === c % 2 ? C.yellow : C.yellowDeep}" stroke="${C.ink}" stroke-width="1"/>`;
    }
  }
  const cap = text(40, y + 220, "14 single crochet stitches and 16 rows for about 10 by 10 centimeters.", { size: 20, width: 400 });
  write("bag-holder-step-01.svg", frame("Gauge for solid fabric", "Fourteen single crochet stitches and sixteen rows for about 10 by 10 centimeters.", `${h.svg}${grid}${cap.svg}`, y + 260));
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
      mesh += `<text x="${x + 6}" y="${yy + 20}" font-size="20" fill="${C.soft}">dc</text>`;
      mesh += `<text x="${x + 24}" y="${yy + 10}" font-size="20" fill="${C.faint}">ch</text>`;
    }
  }
  const cap = text(40, y + 230, "Repeat: double crochet, chain 1, skip 1. Twenty-four mesh spaces around.", { size: 20, width: 400 });
  write("bag-holder-step-02.svg", frame("Square mesh stitch", "Square mesh: double crochet, chain one, skip one, twenty-four spaces around.", `${h.svg}${mesh}${cap.svg}`, y + 280));
}

function bottomRing() {
  const h = heading("3", "Bottom exit ring");
  let y = h.y + 10;
  const body = `
${h.svg}
<circle cx="240" cy="${y + 110}" r="70" fill="none" stroke="${C.yellowDeep}" stroke-width="18"/>
<circle cx="240" cy="${y + 110}" r="70" fill="none" stroke="${C.ink}" stroke-width="2"/>
${text(40, y + 210, "Chain 24 and join. Work four solid single-crochet rounds.", { size: 20, width: 400 }).svg}
${text(40, y + 250, "This is the only exit. Bags pull down through this opening.", { size: 20, width: 400 }).svg}
`;
  write("bag-holder-step-03.svg", frame("Bottom exit ring", "Twenty-four stitch bottom exit ring with a solid single-crochet band.", body, y + 300));
}

function increases() {
  const h = heading("4", "Increase to 48");
  let y = h.y + 4;
  const rings = [24, 30, 36, 42, 48];
  let dots = "";
  rings.forEach((n, i) => {
    const r = 30 + i * 22;
    for (let k = 0; k < Math.min(n, 20); k++) {
      const a = (k / Math.min(n, 20)) * Math.PI * 2 - Math.PI / 2;
      dots += `<circle cx="${(240 + Math.cos(a) * r).toFixed(1)}" cy="${(y + 140 + Math.sin(a) * r * 0.7).toFixed(1)}" r="4" fill="${C.yellow}" stroke="${C.ink}" stroke-width="1"/>`;
    }
    dots += `<text x="360" y="${y + 50 + i * 28}" font-size="20" fill="${C.ink}">${n}</text>`;
  });
  const cap = text(40, y + 280, "Rounds 5 to 8: 30, 36, 42, then 48 stitches.", { size: 20, width: 400 });
  write("bag-holder-step-04.svg", frame("Increase to 48", "Increase path from 24 stitches to 48 stitches for the wide mesh body.", `${h.svg}${dots}${cap.svg}`, y + 320));
}

function reinforce() {
  // unused oval removed — keep file as bottom band reminder
  const h = heading("5", "Solid band under mesh");
  let y = h.y + 10;
  const body = `
${h.svg}
<rect x="100" y="${y}" width="280" height="50" rx="8" fill="${C.yellowDeep}" stroke="${C.ink}" stroke-width="2"/>
<rect x="100" y="${y + 50}" width="280" height="90" rx="4" fill="${C.yellow}" stroke="${C.ink}" stroke-width="2"/>
${text(40, y + 170, "Two even single-crochet rounds at 48 stitches before the mesh.", { size: 20, width: 400 }).svg}
`;
  write("bag-holder-step-05.svg", frame("Solid band under mesh", "Two even single crochet rounds at forty-eight stitches before the mesh.", body, y + 220));
}

function meshBody() {
  const h = heading("6", "Mesh body");
  let y = h.y + 8;
  let rows = "";
  for (let r = 0; r < 7; r++) {
    for (let c = 0; c < 10; c++) {
      rows += `<rect x="${60 + c * 36}" y="${y + r * 28}" width="20" height="22" fill="none" stroke="${C.ink}" stroke-width="2"/>`;
    }
  }
  const cap = text(40, y + 220, "Fourteen mesh rounds at 24 spaces. About 17 cm of open body.", { size: 20, width: 400 });
  write("bag-holder-step-06.svg", frame("Mesh body", "Fourteen mesh rounds with twenty-four spaces for the body height.", `${h.svg}${rows}${cap.svg}`, y + 270));
}

function topRim() {
  const h = heading("7", "Decrease and rim");
  let y = h.y + 10;
  const body = `
${h.svg}
<rect x="90" y="${y + 50}" width="300" height="70" rx="8" fill="${C.yellow}" stroke="${C.ink}" stroke-width="2"/>
<rect x="120" y="${y}" width="240" height="55" rx="6" fill="${C.yellowDeep}" stroke="${C.ink}" stroke-width="2"/>
${text(40, y + 150, "Decrease 48 to 36, then three solid rim rounds.", { size: 20, width: 400 }).svg}
`;
  write("bag-holder-step-07.svg", frame("Decrease and rim", "Decrease to thirty-six stitches and work three solid rim rounds.", body, y + 200));
}

function loop() {
  const h = heading("8", "One hanging loop");
  let y = h.y + 10;
  const body = `
${h.svg}
<rect x="120" y="${y + 70}" width="240" height="36" rx="6" fill="${C.yellowDeep}" stroke="${C.ink}" stroke-width="2"/>
<path d="M190 ${y + 70} V${y + 15} H290 V${y + 70}" fill="none" stroke="${C.ink}" stroke-width="6" stroke-linecap="round"/>
<circle cx="240" cy="${y + 8}" r="10" fill="#c4a574" stroke="${C.ink}"/>
${text(40, y + 140, "Five single crochet across for about 18 rows. Join opposite.", { size: 20, width: 400 }).svg}
${text(40, y + 180, "One loop only. No second strap on this model.", { size: 20, width: 400 }).svg}
`;
  write("bag-holder-step-08.svg", frame("One hanging loop", "One five-stitch hanging loop worked from the rim and joined opposite.", body, y + 230));
}

function lemon() {
  const h = heading("9", "Dimensional lemon");
  let y = h.y + 8;
  const counts = [6, 12, 18, 18, 18, 12, 6];
  let rings = "";
  counts.forEach((n, i) => {
    rings += `<circle cx="180" cy="${y + 140}" r="${16 + i * 14}" fill="none" stroke="${C.lemon}" stroke-width="3"/>`;
    rings += `<text x="300" y="${y + 40 + i * 28}" font-size="20" fill="${C.ink}">R${i + 1}: ${n} sc</text>`;
  });
  const cap = text(40, y + 280, "Stuff before the last decreases. Make exactly two lemons.", { size: 20, width: 400 });
  write("bag-holder-step-09.svg", frame("Dimensional lemon", "Amigurumi lemon: increase to eighteen, stuff, decrease. Make two.", `${h.svg}${rings}${cap.svg}`, y + 320));
}

function leaf() {
  const h = heading("10", "Leaf");
  let y = h.y + 10;
  const body = `
${h.svg}
<path d="M120 ${y + 80} C160 ${y + 20} 220 ${y + 20} 260 ${y + 80} C220 ${y + 100} 160 ${y + 100} 120 ${y + 80} Z" fill="${C.leaf}" stroke="${C.ink}" stroke-width="2"/>
${text(40, y + 140, "Chain 8. Slip stitch, single, half double, double, half double, single, slip stitch.", { size: 20, width: 400 }).svg}
${text(40, y + 180, "Make four leaves: two for each lemon.", { size: 20, width: 400 }).svg}
`;
  write("bag-holder-step-10.svg", frame("Leaf", "Leaf on a chain of eight. Make four leaves.", body, y + 230));
}

function placement() {
  const h = heading("11", "Lemon placement");
  let y = h.y + 10;
  const body = `
${h.svg}
<path d="M200 ${y} C175 ${y + 50} 165 ${y + 120} 165 ${y + 170} C165 ${y + 220} 190 ${y + 250} 240 ${y + 255} C290 ${y + 250} 315 ${y + 220} 315 ${y + 170} C315 ${y + 120} 305 ${y + 50} 280 ${y} Z" fill="${C.yellow}" stroke="${C.ink}" stroke-width="2"/>
<ellipse cx="200" cy="${y + 175}" rx="16" ry="22" fill="${C.lemon}" stroke="${C.ink}" stroke-width="1.5"/>
<ellipse cx="280" cy="${y + 175}" rx="16" ry="22" fill="${C.lemon}" stroke="${C.ink}" stroke-width="1.5"/>
<ellipse cx="240" cy="${y + 250}" rx="24" ry="12" fill="${C.paper}" stroke="${C.ink}" stroke-width="2"/>
${text(40, y + 290, "Two lemons only: lower front, left and right, above the exit.", { size: 20, width: 400 }).svg}
`;
  write("bag-holder-step-11.svg", frame("Lemon placement", "Two lemons on the lower front, left and right, above the bottom exit.", body, y + 340));
}

function bagFlow() {
  const h = heading("12", "Load and dispense");
  let y = h.y + 10;
  const body = `
${h.svg}
<path d="M200 ${y + 40} C175 ${y + 80} 165 ${y + 140} 165 ${y + 180} C165 ${y + 220} 200 ${y + 250} 240 ${y + 255} C280 ${y + 250} 315 ${y + 220} 315 ${y + 180} C315 ${y + 140} 305 ${y + 80} 280 ${y + 40} Z" fill="${C.yellow}" stroke="${C.ink}" stroke-width="2"/>
<path d="M220 ${y + 20} L240 ${y} L260 ${y + 20}" fill="none" stroke="${C.terra}" stroke-width="3"/>
<ellipse cx="240" cy="${y + 250}" rx="24" ry="12" fill="${C.paper}" stroke="${C.ink}" stroke-width="2"/>
<path d="M240 ${y + 255} L240 ${y + 300}" fill="none" stroke="${C.terra}" stroke-width="3"/>
${text(40, y + 330, "Bags enter at the top. Pull one bag down through the bottom.", { size: 20, width: 400 }).svg}
`;
  write("bag-holder-step-12.svg", frame("Load and dispense", "Bags enter at the top and leave through the bottom opening.", body, y + 380));
}

function roundMap() {
  const h = heading(null, "Round map");
  let y = h.y + 6;
  const rows = [
    ["1 to 4", "Bottom exit, 24 sc"],
    ["5 to 8", "Increase to 48"],
    ["9 to 10", "Solid band"],
    ["11 to 24", "Mesh body"],
    ["25 to 30", "Decrease and rim"],
    ["Loop", "One 5-st strap"],
    ["Appliques", "2 lemons, 4 leaves"],
  ];
  let table = "";
  rows.forEach((row, i) => {
    const yy = y + i * 36;
    table += `<rect x="40" y="${yy}" width="400" height="32" fill="${i % 2 ? C.deep : C.paper}" stroke="${C.rule}"/>`;
    table += `<text x="52" y="${yy + 22}" font-size="20" fill="${C.ink}">${esc(row[0])}</text>`;
    table += `<text x="180" y="${yy + 22}" font-size="20" fill="${C.soft}">${esc(row[1])}</text>`;
  });
  write("bag-holder-step-13.svg", frame("Round map", "Round map from bottom exit through mesh, rim, one loop, and two lemons.", `${h.svg}${table}`, y + rows.length * 36 + 30));
}

function finalCheck() {
  const h = heading("14", "Final check");
  let y = h.y + 10;
  const body = `
${h.svg}
${text(40, y + 20, "Bottom exit reinforced. Mesh even. One loop. Two lemons.", { size: 20, width: 400 }).svg}
${text(40, y + 60, "No front oval. No second strap. No third lemon.", { size: 20, width: 400 }).svg}
`;
  write("bag-holder-step-14.svg", frame("Final check", "Final check: bottom exit, mesh body, one loop, two lemons.", body, y + 120));
}

function install() {
  const h = heading(null, "Safe hang");
  let y = h.y + 10;
  const body = `
${h.svg}
<rect x="80" y="${y}" width="320" height="40" fill="${C.deep}" stroke="${C.ink}"/>
<circle cx="240" cy="${y + 55}" r="12" fill="#c4a574"/>
<path d="M210 ${y + 70} V${y + 110} H270 V${y + 70}" fill="none" stroke="${C.ink}" stroke-width="5"/>
<path d="M190 ${y + 110} C170 ${y + 150} 165 ${y + 200} 190 ${y + 240} C210 ${y + 260} 270 ${y + 260} 290 ${y + 240} C315 ${y + 200} 310 ${y + 150} 290 ${y + 110} Z" fill="${C.yellow}" stroke="${C.ink}" stroke-width="2"/>
${text(40, y + 290, "Use a fixed cabinet knob. Keep plastic bags away from children.", { size: 20, width: 400 }).svg}
`;
  write("bag-holder-install.svg", frame("Safe hang", "Hang the single loop on a fixed knob with room to load and pull.", body, y + 340));
}

function tension() {
  const h = heading(null, "Check flat width");
  let y = h.y + 10;
  const body = `
${h.svg}
<rect x="100" y="${y}" width="280" height="120" rx="12" fill="${C.yellow}" stroke="${C.ink}" stroke-width="2"/>
${text(120, y + 160, "About 14 to 15 cm flat on the mesh", { size: 20, width: 280 }).svg}
`;
  write("bag-holder-tension.svg", frame("Check flat width", "Check flat width of the mesh tube near fourteen to fifteen centimeters.", body, y + 210));
}

fullConstruction();
gauge();
meshChart();
bottomRing();
increases();
reinforce();
meshBody();
topRim();
loop();
lemon();
leaf();
placement();
bagFlow();
roundMap();
finalCheck();
install();
tension();
console.log("single-model bag-holder diagrams written");
