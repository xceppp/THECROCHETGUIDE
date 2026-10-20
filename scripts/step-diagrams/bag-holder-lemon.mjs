/**
 * SVGs for the LOCKED product: pale-yellow mesh, dual straps, front oval, 3 lemons.
 * Colors from planning/bag-holder-product-manifest.json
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
  body: "#E8D49A",
  strap: "#E6D097",
  lemon: "#D8BA59",
  lemonHi: "#F0D67B",
  leaf: "#78894B",
  leafDark: "#586B36",
  kitchen: "#E9D9C7",
  knob: "#B8996B",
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

function text(x, y, str, opts = {}) {
  const { size = 22, fill = C.ink, anchor = "start", weight = "normal", width = W - 2 * x } = opts;
  const lines = wrap(str, size, weight === "bold" ? width * 0.88 : width * 0.96);
  return {
    svg: lines
      .map(
        (l, i) =>
          `<text x="${x}" y="${y + i * size * 1.25}" font-size="${size}" fill="${fill}" text-anchor="${anchor}"${weight !== "normal" ? ` font-weight="${weight}"` : ""}>${esc(l)}</text>`,
      )
      .join(""),
    height: lines.length * size * 1.25,
  };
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

function lemon(cx, cy, s = 1) {
  return `<ellipse cx="${cx}" cy="${cy}" rx="${14 * s}" ry="${20 * s}" fill="${C.lemon}" stroke="${C.ink}" stroke-width="1.5"/>
<path d="M${cx} ${cy - 18 * s} q${-10 * s} ${-12 * s} ${-2 * s} ${-18 * s}" fill="none" stroke="${C.leaf}" stroke-width="3"/>
<path d="M${cx} ${cy - 18 * s} q${10 * s} ${-12 * s} ${2 * s} ${-18 * s}" fill="none" stroke="${C.leafDark}" stroke-width="3"/>`;
}

function fullConstruction() {
  const h = heading(null, "Locked product outline");
  let y = h.y + 20;
  const body = `
${h.svg}
<rect x="170" y="${y}" width="140" height="260" rx="18" fill="${C.body}" stroke="${C.ink}" stroke-width="2"/>
<rect x="170" y="${y}" width="140" height="28" fill="${C.strap}" stroke="${C.ink}" stroke-width="2"/>
<rect x="170" y="${y + 220}" width="140" height="40" fill="${C.strap}" stroke="${C.ink}" stroke-width="2"/>
<path d="M200 ${y} V${y - 55} H280 V${y}" fill="none" stroke="${C.strap}" stroke-width="7" stroke-linecap="round"/>
<circle cx="240" cy="${y - 48}" r="10" fill="${C.knob}" stroke="${C.ink}"/>
<ellipse cx="240" cy="${y + 235}" rx="40" ry="16" fill="${C.paper}" stroke="${C.ink}" stroke-width="3"/>
${lemon(210, y + 90, 0.9)}
${lemon(255, y + 145, 0.85)}
${lemon(280, y + 160, 0.85)}
${text(40, y + 290, "Dual straps. Front oval. Three lemons. Pale yellow mesh.", { size: 20, width: 400 }).svg}
${text(40, y + 330, "Body about 32 to 36 cm tall at the sample gauge.", { size: 20, width: 400 }).svg}
`;
  write(
    "bag-holder-full-construction.svg",
    frame(
      "Locked product outline",
      "Canonical pale yellow mesh bag holder with dual straps, front oval opening, and three lemon appliques.",
      body,
      y + 380,
    ),
  );
}

function gauge() {
  const h = heading("1", "Gauge");
  let y = h.y + 8;
  // Compact 14-wide by 16-tall stitch grid inside a labeled 10 cm square
  const cellW = 26;
  const cellH = 14;
  const cols = 14;
  const rows = 16;
  const gx = 70;
  const gy = y;
  let grid = `<rect x="${gx - 8}" y="${gy - 8}" width="${cols * cellW + 16}" height="${rows * cellH + 16}" fill="${C.deep}" stroke="${C.ink}" stroke-width="2"/>`;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      grid += `<rect x="${gx + c * cellW}" y="${gy + r * cellH}" width="${cellW - 2}" height="${cellH - 2}" rx="2" fill="${(r + c) % 2 ? C.body : C.strap}" stroke="${C.ink}" stroke-width="0.8"/>`;
    }
  }
  grid += `<text x="${gx + (cols * cellW) / 2}" y="${gy - 14}" font-size="20" fill="${C.ink}" text-anchor="middle">14 sc</text>`;
  grid += `<text x="${gx - 14}" y="${gy + (rows * cellH) / 2}" font-size="20" fill="${C.ink}" text-anchor="middle" transform="rotate(-90 ${gx - 14} ${gy + (rows * cellH) / 2})">16 rows</text>`;
  const captionY = gy + rows * cellH + 36;
  const cap1 = text(40, captionY, "Solid Color A: 14 sc and 16 rows equal 10 by 10 cm.", {
    size: 20,
    width: 400,
  });
  write(
    "bag-holder-step-01.svg",
    frame(
      "Gauge",
      "Fourteen single crochet stitches and sixteen rows equal about 10 by 10 centimeters in pale yellow.",
      `${h.svg}${grid}${cap1.svg}`,
      captionY + cap1.height + 24,
    ),
  );
}

function mesh() {
  const h = heading("2", "Square mesh");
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
  write(
    "bag-holder-step-02.svg",
    frame(
      "Square mesh",
      "Mesh repeat: double crochet, chain one, skip one. Twenty-four spaces around forty-eight stitches.",
      `${h.svg}${mesh}${text(40, y + 230, "dc, ch 1, skip 1. Twenty-four spaces around.", { size: 20, width: 400 }).svg}`,
      y + 280,
    ),
  );
}

function bottom() {
  const h = heading("3", "Solid bottom band");
  let y = h.y + 10;
  const body = `
${h.svg}
<rect x="120" y="${y}" width="240" height="100" rx="12" fill="${C.body}" stroke="${C.ink}" stroke-width="2"/>
${text(40, y + 130, "Start with a 48-stitch solid single-crochet band (bottom of the tube).", { size: 20, width: 400 }).svg}
${text(40, y + 170, "The oval opening is cut into this lower solid zone later.", { size: 20, width: 400 }).svg}
`;
  write("bag-holder-step-03.svg", frame("Solid bottom band", "Solid single crochet band that will hold the front oval opening.", body, y + 220));
}

function oval() {
  const h = heading("4", "Front oval opening");
  let y = h.y + 10;
  const body = `
${h.svg}
<rect x="100" y="${y}" width="280" height="140" rx="14" fill="${C.body}" stroke="${C.ink}" stroke-width="2"/>
<ellipse cx="240" cy="${y + 75}" rx="70" ry="28" fill="${C.paper}" stroke="${C.ink}" stroke-width="4"/>
${text(40, y + 170, "Skip 12 front stitches and chain 12 across for 8 rounds.", { size: 20, width: 400 }).svg}
${text(40, y + 210, "Then sc about 40 stitches around the oval to reinforce it.", { size: 20, width: 400 }).svg}
`;
  write(
    "bag-holder-step-04.svg",
    frame(
      "Front oval opening",
      "Lower front oval: skip twelve stitches, chain twelve for eight rounds, then reinforce.",
      body,
      y + 260,
    ),
  );
}

function reinforce() {
  const h = heading("5", "Reinforce oval");
  let y = h.y + 10;
  const body = `
${h.svg}
<ellipse cx="240" cy="${y + 90}" rx="90" ry="40" fill="none" stroke="${C.strap}" stroke-width="14"/>
<ellipse cx="240" cy="${y + 90}" rx="90" ry="40" fill="none" stroke="${C.ink}" stroke-width="2"/>
${text(40, y + 170, "One round of single crochet around the oval edge.", { size: 20, width: 400 }).svg}
`;
  write("bag-holder-step-05.svg", frame("Reinforce oval", "Single crochet reinforcement around the front oval opening.", body, y + 220));
}

function meshBody() {
  const h = heading("6", "Mesh body");
  let y = h.y + 8;
  let rows = "";
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 10; c++) {
      rows += `<rect x="${60 + c * 36}" y="${y + r * 28}" width="20" height="22" fill="none" stroke="${C.ink}" stroke-width="2"/>`;
    }
  }
  write(
    "bag-holder-step-06.svg",
    frame(
      "Mesh body",
      "Sixteen mesh rounds at twenty-four spaces for the open cylinder body.",
      `${h.svg}${rows}${text(40, y + 250, "Sixteen mesh rounds at 24 spaces. About 20 cm of body.", { size: 20, width: 400 }).svg}`,
      y + 300,
    ),
  );
}

function rim() {
  const h = heading("7", "Solid top rim");
  let y = h.y + 10;
  const body = `
${h.svg}
<rect x="90" y="${y + 45}" width="300" height="70" rx="8" fill="${C.body}" stroke="${C.ink}" stroke-width="2"/>
<rect x="90" y="${y}" width="300" height="50" rx="6" fill="${C.strap}" stroke="${C.ink}" stroke-width="2"/>
${text(40, y + 150, "Five single-crochet rounds on all 48 stitches after the mesh.", { size: 20, width: 400 }).svg}
`;
  write("bag-holder-step-07.svg", frame("Solid top rim", "Five single crochet rounds form the firm top rim for the two straps.", body, y + 200));
}

function straps() {
  const h = heading("8", "Two integrated straps");
  let y = h.y + 10;
  const body = `
${h.svg}
<rect x="100" y="${y + 80}" width="280" height="40" rx="6" fill="${C.strap}" stroke="${C.ink}" stroke-width="2"/>
<path d="M150 ${y + 80} V${y + 15} H210 V${y + 80}" fill="${C.body}" stroke="${C.ink}" stroke-width="3"/>
<path d="M270 ${y + 80} V${y + 15} H330 V${y + 80}" fill="${C.body}" stroke="${C.ink}" stroke-width="3"/>
<path d="M210 ${y + 15} Q240 ${y - 20} 270 ${y + 15}" fill="none" stroke="${C.ink}" stroke-width="4"/>
<circle cx="240" cy="${y - 8}" r="10" fill="${C.knob}" stroke="${C.ink}"/>
${text(40, y + 150, "Each strap: 6 sc across for about 20 rows. Sew tips together.", { size: 20, width: 400 }).svg}
${text(40, y + 190, "Two straps only. They meet on one cabinet knob.", { size: 20, width: 400 }).svg}
`;
  write(
    "bag-holder-step-08.svg",
    frame(
      "Two integrated straps",
      "Two six-stitch straps from opposite rim sides, tips sewn together for one knob.",
      body,
      y + 240,
    ),
  );
}

function lemonChart() {
  const h = heading("9", "Dimensional lemon");
  let y = h.y + 8;
  const counts = [6, 12, 18, 18, 18, 12, 6];
  let rings = "";
  counts.forEach((n, i) => {
    rings += `<circle cx="180" cy="${y + 140}" r="${16 + i * 14}" fill="none" stroke="${C.lemon}" stroke-width="3"/>`;
    rings += `<text x="300" y="${y + 40 + i * 28}" font-size="20" fill="${C.ink}">R${i + 1}: ${n}</text>`;
  });
  write(
    "bag-holder-step-09.svg",
    frame(
      "Dimensional lemon",
      "Amigurumi lemon: increase to eighteen stitches, stuff, decrease. Make three.",
      `${h.svg}${rings}${text(40, y + 280, "Stuff lightly. Make three lemons for this model.", { size: 20, width: 400 }).svg}`,
      y + 330,
    ),
  );
}

function leaf() {
  const h = heading("10", "Leaf");
  let y = h.y + 10;
  const body = `
${h.svg}
<path d="M120 ${y + 80} C160 ${y + 20} 220 ${y + 20} 260 ${y + 80} C220 ${y + 100} 160 ${y + 100} 120 ${y + 80} Z" fill="${C.leaf}" stroke="${C.ink}" stroke-width="2"/>
${text(40, y + 140, "Chain 8. Slip stitch, sc, hdc, dc, hdc, sc, slip stitch.", { size: 20, width: 400 }).svg}
${text(40, y + 180, "Make five or six sage-olive leaves.", { size: 20, width: 400 }).svg}
`;
  write("bag-holder-step-10.svg", frame("Leaf", "Leaf on a chain of eight in sage-olive green.", body, y + 230));
}

function placement() {
  const h = heading("11", "Lemon placement");
  let y = h.y + 10;
  const body = `
${h.svg}
<rect x="170" y="${y}" width="140" height="230" rx="16" fill="${C.body}" stroke="${C.ink}" stroke-width="2"/>
${lemon(220, y + 70, 0.95)}
${lemon(250, y + 140, 0.85)}
${lemon(275, y + 155, 0.85)}
<ellipse cx="240" cy="${y + 200}" rx="36" ry="14" fill="${C.paper}" stroke="${C.ink}" stroke-width="2"/>
${text(40, y + 260, "One lemon high. Pair lower right, above the oval.", { size: 20, width: 400 }).svg}
`;
  write(
    "bag-holder-step-11.svg",
    frame(
      "Lemon placement",
      "Front placement: one lemon high, a pair lower above the oval opening.",
      body,
      y + 310,
    ),
  );
}

function flow() {
  const h = heading("12", "Load and dispense");
  let y = h.y + 10;
  const body = `
${h.svg}
<rect x="170" y="${y + 30}" width="140" height="200" rx="16" fill="${C.body}" stroke="${C.ink}" stroke-width="2"/>
<path d="M200 ${y + 20} L240 ${y} L280 ${y + 20}" fill="none" stroke="${C.terra}" stroke-width="3"/>
<ellipse cx="240" cy="${y + 190}" rx="36" ry="14" fill="${C.paper}" stroke="${C.ink}" stroke-width="2"/>
<path d="M280 ${y + 190} L330 ${y + 210}" fill="none" stroke="${C.terra}" stroke-width="3"/>
${text(40, y + 260, "Bags enter at the top. Pull one bag through the front oval.", { size: 20, width: 400 }).svg}
`;
  write(
    "bag-holder-step-12.svg",
    frame(
      "Load and dispense",
      "Bags load through the top and leave through the lower front oval opening.",
      body,
      y + 310,
    ),
  );
}

function roundMap() {
  const h = heading(null, "Round map");
  let y = h.y + 6;
  const rows = [
    ["1 to 6", "Solid bottom, 48 sc"],
    ["7 to 14", "Oval opening rounds"],
    ["15 to 17", "Solid above oval"],
    ["18 to 33", "Mesh body, 16 rounds"],
    ["34 to 38", "Solid top rim"],
    ["Straps", "Two, 6 sc by 20 rows"],
    ["Appliques", "3 lemons, 5 to 6 leaves"],
  ];
  let table = "";
  rows.forEach((row, i) => {
    const yy = y + i * 36;
    table += `<rect x="40" y="${yy}" width="400" height="32" fill="${i % 2 ? C.deep : C.paper}" stroke="${C.rule}"/>`;
    table += `<text x="52" y="${yy + 22}" font-size="20" fill="${C.ink}">${esc(row[0])}</text>`;
    table += `<text x="180" y="${yy + 22}" font-size="20" fill="${C.soft}">${esc(row[1])}</text>`;
  });
  write("bag-holder-step-13.svg", frame("Round map", "Round map for the locked dual-strap front-oval lemon holder.", `${h.svg}${table}`, y + rows.length * 36 + 30));
}

function finalCheck() {
  const h = heading("14", "Final check");
  let y = h.y + 10;
  write(
    "bag-holder-step-14.svg",
    frame(
      "Final check",
      "Confirm dual straps, front oval, three lemons, and pale yellow mesh match the master photo.",
      `${h.svg}${text(40, y + 10, "Dual straps. Front oval. Three lemons. Same mesh as the master photo.", { size: 20, width: 400 }).svg}${text(40, y + 60, "Reject any image that shows a different dispenser.", { size: 20, width: 400 }).svg}`,
      y + 130,
    ),
  );
}

function install() {
  const h = heading(null, "Safe hang");
  let y = h.y + 10;
  const body = `
${h.svg}
<rect x="80" y="${y}" width="320" height="36" fill="${C.kitchen}" stroke="${C.ink}"/>
<circle cx="240" cy="${y + 50}" r="12" fill="${C.knob}"/>
<path d="M180 ${y + 70} V${y + 110} H300 V${y + 70}" fill="none" stroke="${C.strap}" stroke-width="6"/>
<rect x="170" y="${y + 110}" width="140" height="150" rx="14" fill="${C.body}" stroke="${C.ink}" stroke-width="2"/>
${text(40, y + 290, "Hang both straps on a fixed knob. Keep bags away from children.", { size: 20, width: 400 }).svg}
`;
  write("bag-holder-install.svg", frame("Safe hang", "Hang both straps on a fixed cabinet knob.", body, y + 340));
}

function tension() {
  const h = heading(null, "Flat width check");
  let y = h.y + 10;
  write(
    "bag-holder-tension.svg",
    frame(
      "Flat width check",
      "Measure flat width near fifteen centimeters after the solid wall and after the mesh.",
      `${h.svg}<rect x="100" y="${y}" width="280" height="110" rx="12" fill="${C.body}" stroke="${C.ink}" stroke-width="2"/>${text(120, y + 150, "About 15 cm flat at 48 stitches", { size: 20, width: 280 }).svg}`,
      y + 200,
    ),
  );
}

fullConstruction();
gauge();
mesh();
bottom();
oval();
reinforce();
meshBody();
rim();
straps();
lemonChart();
leaf();
placement();
flow();
roundMap();
finalCheck();
install();
tension();
console.log("locked dual-strap oval diagrams written");
