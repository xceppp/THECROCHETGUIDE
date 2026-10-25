// Diagrams for the navy lace fingerless gloves. Every number is from that article.
import fs from "node:fs";
import { chainStart, compare, frame, heading, text, colors as C, symbol, W } from "./lib.mjs";

const outDir = "public/diagrams";

function write(name, svg) {
  fs.writeFileSync(`${outDir}/${name}`, svg);
  const height = svg.match(/viewBox="0 0 480 (\d+)"/)[1];
  const sizes = [...svg.matchAll(/font-size="(\d+)/g)].map((m) => Number(m[1]));
  const small = Math.min(...sizes);
  if (small < 20) throw new Error(`${name} font ${small}`);
  console.log(`${name} ${height}`);
}

function shellSchema() {
  const h = heading(null, "SHELL = (2 dc, ch 2, 2 dc)");
  let body = h.svg;
  let y = h.y + 36;
  const fans = [
    { x: 48, label: "shell" },
    { x: 268, label: "next shell" },
  ];
  for (const fan of fans) {
    body += symbol("dc", fan.x, y + 28, 22, C.ink);
    body += symbol("dc", fan.x + 34, y + 8, 22, C.terraDeep);
    body += symbol("dc", fan.x + 78, y + 8, 22, C.terraDeep);
    body += symbol("dc", fan.x + 112, y + 28, 22, C.ink);
    body += text(fan.x + 56, y + 62, "ch 2", {
      size: 22,
      anchor: "middle",
      fill: C.terraDeep,
      width: 90,
    }).svg;
    body += text(fan.x + 56, y + 92, fan.label, {
      size: 20,
      anchor: "middle",
      fill: C.soft,
      width: 140,
    }).svg;
  }
  body += text(214, y + 36, "ch 1", {
    size: 20,
    anchor: "middle",
    fill: C.sage,
    width: 70,
  }).svg;
  y += 130;
  const a = text(20, y, "One motif. The next shell goes in the ch-2 center.", {
    size: 22,
    weight: "bold",
  });
  body += a.svg;
  y += a.height + 6;
  const b = text(20, y, "The ch 1 between shells is only a separator. Do not put a shell there.", {
    size: 20,
    fill: C.soft,
  });
  body += b.svg;
  y += b.height + 12;
  return frame(
    "SHELL = (2 dc, ch 2, 2 dc)",
    "One shell is 2 dc, ch 2, 2 dc in one place. The next shell goes in that ch-2 center. The ch 1 between shells is only a separator.",
    body,
    y,
  );
}

function repeatChart() {
  const h = heading(null, "Foundation stitches = 3 × shells");
  let body = h.svg;
  let y = h.y + 8;
  const rows = [
    ["Shells", "Foundation sc"],
    ["10", "30"],
    ["11", "33"],
    ["12", "36"],
    ["13", "39"],
    ["14", "42"],
  ];
  rows.forEach((row, i) => {
    const hot = row[0] === "12";
    body += `<rect x="40" y="${y}" width="400" height="36" fill="${hot ? "#f3dfd6" : i === 0 ? C.deep : "none"}" stroke="${C.rule}"/>`;
    body += `<text x="80" y="${y + 26}" font-size="22" fill="${hot ? C.terraDeep : C.ink}" font-weight="${i === 0 || hot ? "bold" : "normal"}">${row[0]}</text>`;
    body += `<text x="300" y="${y + 26}" font-size="22" fill="${hot ? C.terraDeep : C.ink}" font-weight="${i === 0 || hot ? "bold" : "normal"}">${row[1]}</text>`;
    y += 36;
  });
  y += 16;
  const note = text(20, y, "The sample is 12 shells and 36 sc. Cuff rows are a separate count.", {
    size: 20,
    fill: C.soft,
  });
  body += note.svg;
  y += note.height + 12;
  return frame(
    "Foundation stitches = 3 × shells",
    "If you want N shells, the foundation round is 3 times N single crochets. Ten shells need 30, eleven need 33, twelve need 36, thirteen need 39, fourteen need 42. Twelve is the sample.",
    body,
    y,
  );
}

function measures() {
  const h = heading(null, "Five measurements");
  let body = h.svg;
  let y = h.y + 10;
  // Schematic mitt: cuff, hand, thumb notch. Not a stitch map.
  body += `<rect x="150" y="${y + 70}" width="120" height="90" rx="8" fill="${C.deep}" stroke="${C.ink}" stroke-width="3"/>`;
  body += `<rect x="138" y="${y}" width="144" height="78" rx="16" fill="#fbf7ef" stroke="${C.ink}" stroke-width="3"/>`;
  body += `<rect x="262" y="${y + 18}" width="36" height="28" rx="8" fill="${C.paper}" stroke="${C.terra}" stroke-width="3"/>`;
  body += text(300, y + 40, "D", { size: 22, fill: C.terraDeep, width: 40 }).svg;
  body += text(186, y + 46, "hand", { size: 20, anchor: "middle", fill: C.soft, width: 80 }).svg;
  body += text(210, y + 124, "cuff", { size: 20, anchor: "middle", fill: C.soft, width: 80 }).svg;
  body += `<path d="M120 ${y + 78} H150" stroke="${C.terra}" stroke-width="3" marker-end="url(#ah)"/>`;
  body += text(24, y + 74, "B", { size: 22, fill: C.terraDeep, width: 40 }).svg;
  body += `<path d="M120 ${y + 118} H150" stroke="${C.sage}" stroke-width="3" marker-end="url(#ah)"/>`;
  body += text(24, y + 114, "A", { size: 22, fill: C.sage, width: 40 }).svg;
  body += `<path d="M300 ${y + 8} V${y + 150}" stroke="${C.ink}" stroke-width="3" marker-start="url(#ah)" marker-end="url(#ah)"/>`;
  body += text(312, y + 80, "C", { size: 22, width: 40 }).svg;
  body += text(168, y + 168, "E", { size: 22, fill: C.sage, anchor: "middle", width: 40 }).svg;
  y += 200;
  const lines = [
    "A. Wrist around. Start about 0.5–1.5 cm smaller.",
    "B. Palm around, thumb excluded.",
    "C. From the cuff top to the base of the fingers.",
    "D. From the cuff top to where the thumb leaves the palm.",
    "E. Cuff depth. About 7 cm matches the reference look.",
  ];
  for (const line of lines) {
    const t = text(20, y, line, { size: 20 });
    body += t.svg;
    y += t.height + 4;
  }
  return frame(
    "Five measurements",
    "A is wrist circumference. B is palm circumference with the thumb excluded. C is wrist-to-knuckle height. D is the thumb-base position. E is cuff depth, about 7 cm for the reference look.",
    body,
    y + 8,
  );
}

function slitPlan() {
  const h = heading(null, "Closed rounds, then a slit, then close");
  let body = h.svg;
  let y = h.y + 12;
  const bands = [
    { label: "Rounds 1–4", note: "Join every round. 12 shells.", fill: C.deep, gap: false },
    { label: "Rows A–C", note: "Turn. Do not join or chain across.", fill: "#f3dfd6", gap: true },
    { label: "Rejoin", note: "Ch 1 and slip stitch. Then upper rounds.", fill: "#f1f3ed", gap: false },
  ];
  for (const band of bands) {
    body += `<rect x="36" y="${y}" width="${band.gap ? 300 : 400}" height="64" rx="8" fill="${band.fill}" stroke="${C.ink}" stroke-width="2"/>`;
    if (band.gap) {
      body += `<path d="M336 ${y} H436 V${y + 64} H336" fill="none" stroke="${C.terra}" stroke-width="3" stroke-dasharray="6 4"/>`;
      body += text(360, y + 40, "gap", { size: 20, fill: C.terraDeep, width: 70 }).svg;
    }
    body += text(48, y + 40, band.label, { size: 22, weight: "bold", width: 160 }).svg;
    y += 78;
    const t = text(36, y, band.note, { size: 20, fill: C.soft });
    body += t.svg;
    y += t.height + 14;
  }
  return frame(
    "Closed rounds, then a slit, then close",
    "Lace rounds 1 to 4 are joined, 12 shells each. Slit rows A to C are turned and are not joined, so a gap remains for the thumb. The rejoining round uses ch 1 and a slip stitch to close the tube again.",
    body,
    y + 4,
  );
}

function borderSchema() {
  const h = heading(null, "Picot scallop in each shell center");
  let body = h.svg;
  let y = h.y + 28;
  const groups = [40, 175, 310];
  for (const x of groups) {
    body += symbol("sc", x + 16, y + 36, 18, C.ink);
    body += symbol("sc", x + 48, y + 36, 18, C.ink);
    body += `<path d="M${x + 70} ${y + 18} q14 -28 28 0" fill="none" stroke="${C.terra}" stroke-width="3"/>`;
    body += text(x + 84, y + 4, "picot", { size: 20, anchor: "middle", fill: C.terraDeep, width: 70 }).svg;
    body += symbol("sc", x + 108, y + 36, 18, C.ink);
    body += symbol("sc", x + 140, y + 36, 18, C.ink);
  }
  y += 70;
  const a = text(20, y, "In each ch-2 center: 2 sc, ch 3, slip stitch into the first of those chains, 2 sc.", {
    size: 22,
    weight: "bold",
  });
  body += a.svg;
  y += a.height + 8;
  const b = text(20, y, "Between centers, slip stitch loosely in the ch-1 separator. Twelve scallops.", {
    size: 20,
    fill: C.soft,
  });
  body += b.svg;
  y += b.height + 12;
  return frame(
    "Picot scallop in each shell center",
    "The border in each shell center is 2 sc, a picot of ch 3 slip-stitched into the first of those chains, then 2 sc. Slip stitch in the ch-1 separator between centers. Twelve scallops.",
    body,
    y,
  );
}

function columns() {
  const goodDots = (x, y) => {
    let svg = "";
    for (let col = 0; col < 4; col++) {
      for (let row = 0; row < 3; row++) {
        svg += `<circle cx="${x + col * 28}" cy="${y + row * 26}" r="6" fill="${C.sage}"/>`;
      }
    }
    return { svg, height: 78 };
  };
  const badDots = (x, y) => {
    let svg = "";
    for (let col = 0; col < 4; col++) {
      for (let row = 0; row < 3; row++) {
        svg += `<circle cx="${x + col * 28 + row * 10}" cy="${y + row * 26}" r="6" fill="${C.terra}"/>`;
      }
    }
    return { svg, height: 78 };
  };
  return compare({
    title: "Shell centers should stack",
    desc: "Correct: each new shell sits in the ch-2 center below it, so the centers make vertical columns. Mistake: starting in the ch-1 separator makes the shells drift diagonally.",
    good: {
      label: "ch-2 center",
      caption: "Centers stack. Mark the first shell of the round.",
      draw: goodDots,
    },
    bad: {
      label: "ch-1 separator",
      caption: "A shell in the separator chain makes the columns drift.",
      draw: badDots,
    },
  });
}

const files = {
  "navy-gloves-build.svg": chainStart({
    step: "1",
    title: "Cuff starts with chain 19",
    n: 19,
    skip: 1,
    stitch: "sc",
    rowLabel: "Row 1: 18 sc. Rows 2–36: sc in the back loop only.",
    note: "These 18 stitches set how far the cuff extends down the wrist. The row count sets the circumference.",
    desc: "Chain 19. Skip the chain nearest the hook and single crochet in the rest, so row 1 has 18 sc. Rows 2 to 36 are single crochet in the back loop only. The 18 stitches set cuff depth. The row count sets wrist circumference.",
  }),
  "navy-gloves-shell.svg": shellSchema(),
  "navy-gloves-repeats.svg": repeatChart(),
  "navy-gloves-measure.svg": measures(),
  "navy-gloves-slit.svg": slitPlan(),
  "navy-gloves-border.svg": borderSchema(),
  "navy-gloves-columns.svg": columns(),
};

// The build overview is a separate drawing, not the chain chart.
// chainStart above is the cuff start. Add the construction order beside it.
function order() {
  const h = heading(null, "Order of work");
  let body = h.svg;
  let y = h.y + 6;
  const steps = [
    ["1", "Cuff", "36 rows of 18 sc, then join."],
    ["2", "Foundation", "36 sc, or 3 times the shells."],
    ["3", "Lace rounds 1–4", "12 shells. Join each round."],
    ["4", "Slit rows A–C", "Turn. Leave the thumb gap."],
    ["5", "Rejoin", "Ch 1, then upper rounds."],
    ["6", "Border", "2 sc, picot, 2 sc. Twelve."],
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
    "1. Cuff: 36 rows of 18 sc, then join the short ends. 2. Foundation: 36 sc, or 3 times the shell count. 3. Lace rounds 1 to 4: 12 shells, joined. 4. Slit rows A to C: turned, with the thumb gap left open. 5. Rejoin with ch 1, then upper rounds if needed. 6. Border: 2 sc, picot, 2 sc in each of 12 centers.",
    body,
    y + 8,
  );
}

files["navy-gloves-order.svg"] = order();

for (const [name, svg] of Object.entries(files)) write(name, svg);

export default files;
