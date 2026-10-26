// Diagrams for the spiral Christmas tree ornament. Every number is from that article.
import fs from "node:fs";
import { chainStart, frame, heading, text, colors as C, W } from "./lib.mjs";

const outDir = "public/diagrams";

function write(name, svg) {
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(`${outDir}/${name}`, svg);
  const height = svg.match(/viewBox="0 0 480 (\d+)"/)[1];
  const sizes = [...svg.matchAll(/font-size="(\d+)/g)].map((m) => Number(m[1]));
  const small = Math.min(...sizes);
  if (small < 20) throw new Error(`${name} font ${small}`);
  console.log(`${name} ${height}`);
}

function order() {
  const h = heading(null, "Order of work");
  let body = h.svg;
  let y = h.y + 6;
  const steps = [
    ["1", "Red strip", "Ch 7, then 6 sc until 70–80 cm."],
    ["2", "Green edge", "Sc around. 2 sc in each corner."],
    ["3", "Center cord", "Ch 55, sl st back, then measure."],
    ["4", "Spiral", "Wide base, narrower top. 5–7 turns."],
    ["5", "Star", "10 sc, then 20 sc, then 5 points."],
    ["6", "Finish", "Sew the star, make the loop, hang the bell."],
  ];
  for (const [n, title, note] of steps) {
    const titleText = text(76, 0, title, { size: 22, weight: "bold", width: 360 });
    const noteText = text(76, 0, note, { size: 20, fill: C.soft, width: 360 });
    const ph = 18 + titleText.height + noteText.height + 16;
    body += `<rect x="16" y="${y}" width="448" height="${ph}" rx="10" fill="${C.deep}" stroke="${C.rule}"/>`;
    body += `<circle cx="48" cy="${y + 28}" r="16" fill="${C.terra}"/><text x="48" y="${y + 35}" font-size="20" fill="#fff" text-anchor="middle" font-weight="bold">${n}</text>`;
    body += text(76, y + 32, title, { size: 22, weight: "bold", width: 360 }).svg;
    body += text(76, y + 32 + titleText.height + 4, note, { size: 20, fill: C.soft, width: 360 }).svg;
    y += ph + 12;
  }
  return frame(
    "Order of work",
    "1. Red strip: chain 7, then 6 single crochet until the strip is 70 to 80 cm. 2. Green edge: single crochet around, with 2 single crochet in each corner. 3. Center cord: chain 55, slip stitch back, then measure. 4. Spiral: wide at the base and narrower at the top, about 5 to 7 turns. 5. Star: 10 single crochet, then 20 single crochet, then 5 points. 6. Finish: sew the star, make the loop, hang the bell.",
    body,
    y + 8,
  );
}

function widths() {
  const h = heading(null, "Strip width");
  let body = h.svg;
  let y = h.y + 8;
  const rows = [
    ["Start", "Each row", "Use"],
    ["ch 6", "5 sc", "Narrower tree"],
    ["ch 7", "6 sc", "Sample start"],
    ["ch 8", "7 sc", "Wider tree"],
  ];
  rows.forEach((row, i) => {
    const hot = row[0] === "ch 7";
    body += `<rect x="20" y="${y}" width="440" height="40" fill="${hot ? "#f3dfd6" : i === 0 ? C.deep : "none"}" stroke="${C.rule}"/>`;
    body += `<text x="40" y="${y + 28}" font-size="22" fill="${hot ? C.terraDeep : C.ink}" font-weight="${i === 0 || hot ? "bold" : "normal"}">${row[0]}</text>`;
    body += `<text x="180" y="${y + 28}" font-size="22" fill="${hot ? C.terraDeep : C.ink}" font-weight="${i === 0 || hot ? "bold" : "normal"}">${row[1]}</text>`;
    body += `<text x="310" y="${y + 28}" font-size="22" fill="${hot ? C.terraDeep : C.ink}" font-weight="${i === 0 || hot ? "bold" : "normal"}">${row[2]}</text>`;
    y += 40;
  });
  y += 16;
  const note = text(20, y, "Length is still 70–80 cm. Do not add stitches to make it longer.", {
    size: 20,
    fill: C.soft,
  });
  body += note.svg;
  y += note.height + 12;
  return frame(
    "Strip width",
    "Chain 6 gives 5 single crochet per row, for a narrower tree. Chain 7 gives 6 single crochet, the sample start. Chain 8 gives 7 single crochet, for a wider tree. The strip is still 70 to 80 cm long. Extra stitches change the width, not the length.",
    body,
    y,
  );
}

function coils() {
  const h = heading(null, "Wide base, narrow top");
  let body = h.svg;
  let y = h.y + 16;
  const rows = [
    ["6", "2–3 cm", 88],
    ["5", "3.5–4.5 cm", 124],
    ["4", "5–6 cm", 160],
    ["3", "6–7 cm", 196],
    ["2", "7–8 cm", 228],
    ["1", "8–9 cm", 260],
  ];
  for (const [n, label, w] of rows) {
    const name = n === "6" ? "6 top" : n === "1" ? "1 base" : n;
    body += `<ellipse cx="150" cy="${y + 16}" rx="${w / 2}" ry="16" fill="none" stroke="${n === "6" ? C.sage : C.terra}" stroke-width="4" ${n === "6" ? 'stroke-dasharray="7 5"' : ""}/>`;
    body += text(292, y + 22, `${name} · ${label}`, { size: 20, weight: "bold", width: 176 }).svg;
    y += 44;
  }
  const note = text(20, y + 8, "Guides for shaping. Coil 6 is optional. Lift each turn 1.5–2.5 cm.", {
    size: 20,
    fill: C.soft,
  });
  body += note.svg;
  y += note.height + 20;
  return frame(
    "Wide base, narrow top",
    "Shaping guides from the bottom coil upward: 8 to 9 cm, 7 to 8 cm, 6 to 7 cm, 5 to 6 cm, 3.5 to 4.5 cm, and an optional top coil of 2 to 3 cm. Lift each turn about 1.5 to 2.5 cm. These are not stitch counts.",
    body,
    y,
  );
}

function edging() {
  const h = heading(null, "Green edge around the red strip");
  let body = h.svg;
  let y = h.y + 20;
  body += `<rect x="70" y="${y + 36}" width="340" height="70" rx="6" fill="#f3dfd6" stroke="${C.terra}" stroke-width="8"/>`;
  body += text(240, y + 80, "red strip, 6 sc wide", {
    size: 22,
    anchor: "middle",
    fill: C.terraDeep,
    width: 280,
  }).svg;
  body += text(240, y + 16, "long edge: 1 sc in each row end", {
    size: 20,
    anchor: "middle",
    fill: C.sage,
    width: 420,
  }).svg;
  body += text(240, y + 140, "long edge: 1 sc in each row end", {
    size: 20,
    anchor: "middle",
    fill: C.sage,
    width: 420,
  }).svg;
  y += 180;
  const lines = [
    "Short end: 2 sc in the corner, 1 sc in each of 6 stitches, 2 sc in the next corner.",
    "Skip or add an edge stitch only when the green line waves or cups.",
    "Join with a sl st in the first green sc. Optional: a loose sl st around.",
  ];
  for (const line of lines) {
    const t = text(20, y, line, { size: 20 });
    body += t.svg;
    y += t.height + 8;
  }
  return frame(
    "Green edge around the red strip",
    "Work one single crochet into each row end along both long edges. On a short end, work 2 single crochet in the corner, one single crochet in each of the 6 stitches, then 2 single crochet in the next corner. Skip or add an edge stitch only if the green line waves or cups. Join with a slip stitch into the first green single crochet. A second loose slip-stitch round is optional.",
    body,
    y + 12,
  );
}

function star() {
  const h = heading(null, "Star: 10 sc, then 20, then 5 points");
  let body = h.svg;
  let y = h.y + 8;
  const cx = 168;
  const cy = y + 130;
  const pts = [];
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i * 2 * Math.PI) / 5;
    pts.push([cx + Math.cos(a) * 108, cy + Math.sin(a) * 108]);
  }
  const inner = [];
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + Math.PI / 5 + (i * 2 * Math.PI) / 5;
    inner.push([cx + Math.cos(a) * 42, cy + Math.sin(a) * 42]);
  }
  let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < 5; i++) {
    d += ` L${inner[i][0].toFixed(1)} ${inner[i][1].toFixed(1)} L${pts[(i + 1) % 5][0].toFixed(1)} ${pts[(i + 1) % 5][1].toFixed(1)}`;
  }
  d += " Z";
  body += `<path d="${d}" fill="#fbf7ef" stroke="${C.ink}" stroke-width="3"/>`;
  body += `<circle cx="${cx}" cy="${cy}" r="28" fill="${C.deep}" stroke="${C.terra}" stroke-width="3"/>`;
  body += `<text x="${cx}" y="${cy + 8}" font-size="22" fill="${C.terraDeep}" text-anchor="middle" font-weight="bold">20</text>`;
  y += 268;
  const lines = [
    "Round 1: 10 sc in a magic ring. Join.",
    "Round 2: 2 sc in each stitch. (20 sc). Mark every 4.",
    "Each point: sl st in the first of 4, ch 6.",
    "Back down the chain: sl st, sc, hdc, dc, tr.",
    "Then sl st in the next 3 stitches. Repeat 5 times.",
  ];
  for (const line of lines) {
    const t = text(20, y, line, { size: 20 });
    body += t.svg;
    y += t.height + 6;
  }
  return frame(
    "Star: 10 sc, then 20, then 5 points",
    "Round 1 is 10 single crochet in a magic ring. Round 2 is 2 single crochet in each stitch, 20 single crochet. Mark every 4 stitches, five groups. Each point is a slip stitch in the first of the four, chain 6, then slip stitch, single crochet, half double, double, and treble back down that chain, then slip stitch in the next 3 stitches. Five points use all 20 stitches.",
    body,
    y + 12,
  );
}

function parts() {
  const h = heading(null, "Target proportions");
  let body = h.svg;
  let y = h.y + 8;
  const rows = [
    ["Part", "Target"],
    ["Ribbon", "70–80 cm"],
    ["Ribbon width", "1.5–2.5 cm"],
    ["Spiral height", "12–15 cm"],
    ["Bottom coil", "8–9 cm"],
    ["Top coil", "2–3 cm"],
    ["Star", "5–6 cm"],
    ["Bell", "2–2.5 cm"],
    ["Loop", "5–8 cm"],
  ];
  rows.forEach((row, i) => {
    body += `<rect x="24" y="${y}" width="432" height="34" fill="${i === 0 ? C.deep : "none"}" stroke="${C.rule}"/>`;
    body += `<text x="40" y="${y + 24}" font-size="20" fill="${C.ink}" font-weight="${i === 0 ? "bold" : "normal"}">${row[0]}</text>`;
    body += `<text x="280" y="${y + 24}" font-size="20" fill="${C.ink}" font-weight="${i === 0 ? "bold" : "normal"}">${row[1]}</text>`;
    y += 34;
  });
  y += 14;
  const note = text(20, y, "Shaping targets from gauge, not a finished sample.", {
    size: 20,
    fill: C.soft,
  });
  body += note.svg;
  y += note.height + 12;
  return frame(
    "Target proportions",
    "Shaping targets, not guaranteed sizes: ribbon 70 to 80 cm long and 1.5 to 2.5 cm wide, spiral body 12 to 15 cm tall, bottom coil 8 to 9 cm, top coil 2 to 3 cm, star 5 to 6 cm across, bell 2 to 2.5 cm, hanging loop 5 to 8 cm.",
    body,
    y,
  );
}

const files = {
  "spiral-tree-order.svg": order(),
  "spiral-tree-chain.svg": chainStart({
    step: "1",
    title: "Ch 7, then 6 sc",
    n: 7,
    skip: 1,
    stitch: "sc",
    firstLabel: "First sc goes in the 2nd chain from the hook.",
    skipLabel: "That skipped chain is not a stitch. Count 6 sc at the end of the row.",
    rowLabel: "Row 1: 6 sc. Ch 1 and turn. The turning chain does not count.",
    note: "Repeat the row until the relaxed strip measures 70–80 cm. Start at 75 cm.",
    desc: "Chain 7. Skip the chain nearest the hook and single crochet in the rest, so row 1 has 6 single crochet. Chain 1 and turn. The turning chain does not count. Repeat until the relaxed strip measures 70 to 80 cm. A 75 cm strip is the sample start.",
  }),
  "spiral-tree-widths.svg": widths(),
  "spiral-tree-coils.svg": coils(),
  "spiral-tree-edge.svg": edging(),
  "spiral-tree-star.svg": star(),
  "spiral-tree-parts.svg": parts(),
};

for (const [name, svg] of Object.entries(files)) write(name, svg);

export default files;
