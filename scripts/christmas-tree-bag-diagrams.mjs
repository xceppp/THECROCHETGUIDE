/**
 * Diagrams for the Christmas-tree bag holder.
 * Labels come from christmas-tree-bag-counts.mjs.
 */
import fs from "node:fs";
import path from "node:path";
import { frame, text } from "./step-diagrams/lib.mjs";
import { TREE, validateTree, circumferenceCm } from "./christmas-tree-bag-counts.mjs";

const errors = validateTree();
if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}

const outDir = path.resolve("public/diagrams");
const green = "#1E4D38";
const greenSoft = "#7FA38C";
const brown = "#6B4428";
const burg = "#8D3D48";
const gold = "#C4A574";
const ink = "#2f2a26";

function write(name, svg) {
  fs.writeFileSync(path.join(outDir, name), svg);
  const h = Number(svg.match(/viewBox="0 0 480 (\d+)"/)[1]);
  console.log(name, h);
}

function heading(title) {
  const t = text(24, 40, title, { size: 24, weight: "bold", width: 432, fill: green });
  return { svg: t.svg, y: 40 + t.height + 8 };
}

function gauge() {
  const h = heading("Gauge target, not a sample");
  let y = h.y + 8;
  let body = h.svg;
  body += `<rect x="70" y="${y}" width="220" height="220" fill="none" stroke="${green}" stroke-width="3"/>`;
  body += `<path d="M70 ${y + 250} H290" stroke="${gold}" stroke-width="3" marker-end="url(#ah)" marker-start="url(#ah)"/>`;
  body += text(180, y + 282, "10 cm across", { size: 20, anchor: "middle", width: 220, fill: ink }).svg;
  body += text(310, y + 40, `${TREE.gaugeSts} sc`, { size: 22, width: 150, fill: ink }).svg;
  body += text(310, y + 80, `${TREE.gaugeRounds} rounds`, { size: 22, width: 150, fill: ink }).svg;
  const circ = text(
    24,
    y + 330,
    `Circumference, not diameter. 64 sc is about ${circumferenceCm(64)} cm around. 24 sc is about ${circumferenceCm(24)} cm. 16 sc is about ${circumferenceCm(16)} cm.`,
    { size: 20, width: 432, fill: ink },
  );
  body += circ.svg;
  return frame(
    "Gauge for the Christmas tree bag holder",
    "A 10 cm square marked 16 single crochet and 18 rounds. Circumference figures are calculated, not measured on a sample.",
    body,
    y + 330 + circ.height + 24,
  );
}

function cutaway() {
  const h = heading("One hollow tube");
  let y = h.y + 10;
  let body = h.svg;
  body += `<path d="M170 ${y + 40} L150 ${y + 280} L330 ${y + 280} L310 ${y + 40} Z" fill="#E7F0EA" stroke="${green}" stroke-width="3"/>`;
  body += `<rect x="200" y="${y + 280}" width="80" height="70" fill="#EADCC8" stroke="${brown}" stroke-width="3"/>`;
  body += `<path d="M200 ${y + 350} H280" stroke="${brown}" stroke-width="4"/>`;
  body += text(24, y + 30, "Top stays open. 16 sc.", { size: 20, width: 200, fill: ink }).svg;
  body += `<path d="M240 ${y} v28" stroke="${burg}" stroke-width="3" marker-end="url(#ah)"/>`;
  body += text(24, y + 390, "Bags go in the top and out the brown trunk. Do not stuff the tree. Do not close the top.", {
    size: 20,
    width: 432,
    fill: ink,
  }).svg;
  return frame(
    "Cutaway of the bag holder",
    "A hollow green tube with an open 16-stitch top and an open 24-stitch brown trunk. Bags enter at the top and leave through the trunk.",
    body,
    y + 460,
  );
}

function trunkRing() {
  const h = heading("Chain 24, join without a twist");
  let y = h.y + 30;
  let body = h.svg;
  body += `<ellipse cx="240" cy="${y + 70}" rx="120" ry="48" fill="none" stroke="${brown}" stroke-width="8"/>`;
  body += text(240, y + 160, "24 chains. The top of each chain faces the same way.", {
    size: 20,
    anchor: "middle",
    width: 400,
    fill: ink,
  }).svg;
  body += text(24, y + 210, "Join with a slip stitch. That slip stitch is not one of the 24 stitches.", {
    size: 20,
    width: 432,
    fill: ink,
  }).svg;
  return frame(
    "Trunk foundation ring",
    "A chain of 24 joined into an untwisted ring. The joining slip stitch is not counted.",
    body,
    y + 270,
  );
}

function trunkRounds() {
  const h = heading("Eight brown rounds, 24 sc each");
  let y = h.y + 8;
  let body = h.svg;
  for (let i = 0; i < 8; i++) {
    body += `<rect x="140" y="${y + i * 28}" width="200" height="22" rx="4" fill="${i === 7 ? "#EADCC8" : "#C4A484"}" stroke="${brown}" stroke-width="2"/>`;
  }
  body += text(24, y + 250, "T1 through T8. The bottom edge stays open. That opening is the dispenser.", {
    size: 20,
    width: 432,
    fill: ink,
  }).svg;
  return frame(
    "Brown trunk rounds",
    "Eight rounds of 24 single crochet. The bottom of the trunk stays open.",
    body,
    y + 320,
  );
}

function widening() {
  const h = heading("Green rounds 1 to 5");
  let y = h.y + 8;
  let body = h.svg;
  const rows = [
    ["Start", "24 brown"],
    ...TREE.increases.map((row) => [`R${row.round}: ${row.sc} sc, inc, × 8`, String(row.to)]),
  ];
  rows.forEach((row, i) => {
    const yy = y + i * 36;
    body += text(24, yy, row[0], { size: 20, width: 300, fill: ink }).svg;
    body += text(360, yy, row[1], { size: 22, weight: "bold", width: 100, fill: green }).svg;
  });
  return frame(
    "Widening from the trunk",
    "Green rounds 1 to 5 increase from 24 stitches to 32, 40, 48, 56, and 64.",
    body,
    y + rows.length * 36 + 24,
  );
}

function blo() {
  const h = heading("Back loop only, three rounds");
  let y = h.y + 16;
  let body = h.svg;
  body += `<path d="M80 ${y + 40} H220" stroke="${green}" stroke-width="10" stroke-linecap="round"/>`;
  body += `<path d="M100 ${y + 28} Q140 ${y} 180 ${y + 28}" fill="none" stroke="${gold}" stroke-width="6"/>`;
  body += text(240, y + 20, "Front loop stays free", { size: 20, width: 220, fill: ink }).svg;
  body += text(240, y + 52, "Hook under the back loop", { size: 20, width: 220, fill: ink }).svg;
  const note = text(
    24,
    y + 110,
    "BLO only on R6 (64), R19 (48), and R31 (32). R18 and R30 are decreases through both loops.",
    { size: 20, width: 432, fill: ink },
  );
  body += note.svg;
  return frame(
    "Back loop and front loop",
    "The hook goes under the back loop on rounds 6, 19, and 31. The front loops are saved for the shells. Rounds 18 and 30 are worked through both loops.",
    body,
    y + 110 + note.height + 24,
  );
}

function taper() {
  const h = heading("Body counts, R1 to R45");
  let y = h.y + 4;
  let body = h.svg;
  const lines = [
    "R1–R5 increase to 64",
    "R6 BLO 64, then R7–R11 stay 64",
    "R12 both loops to 56",
    "R18 both loops to 48",
    "R19 BLO 48",
    "R24 both loops to 40",
    "R30 both loops to 32",
    "R31 BLO 32",
    "R36 both loops to 24",
    "R42 both loops to 16",
    "R43–R45 stay 16. Top stays open.",
  ];
  lines.forEach((line, i) => {
    const fill = line.includes("BLO") ? burg : ink;
    body += text(24, y + i * 32, line, { size: 20, width: 432, fill }).svg;
  });
  return frame(
    "Taper and anchor rounds",
    "Decrease rounds are 12, 18, 24, 30, 36, and 42, all through both loops. Back-loop anchors are rounds 6, 19, and 31.",
    body,
    y + lines.length * 32 + 20,
  );
}

function shell() {
  const h = heading("One shell uses 4 front loops");
  let y = h.y + 20;
  let body = h.svg;
  const labels = ["sl st", "skip", "5 dc", "skip"];
  labels.forEach((label, i) => {
    const x = 40 + i * 110;
    body += `<circle cx="${x + 40}" cy="${y + 30}" r="22" fill="none" stroke="${i === 2 ? burg : green}" stroke-width="3"/>`;
    body += text(x + 40, y + 80, label, { size: 20, anchor: "middle", width: 100, fill: ink }).svg;
  });
  const note = text(24, y + 130, "Repeat that across the saved front loops. 64 loops make 16 shells. 48 make 12. 32 make 8. Total 36.", {
    size: 20,
    width: 432,
    fill: ink,
  });
  body += note.svg;
  return frame(
    "Shell repeat",
    "Slip stitch, skip one, five double crochet in the next front loop, skip one. Sixteen, twelve, and eight shells.",
    body,
    y + 130 + note.height + 24,
  );
}

function tiers() {
  const h = heading("Three shell bands on one tube");
  let y = h.y + 8;
  let body = h.svg;
  const bands = [
    ["Upper", "R31", "8 shells", "32 loops"],
    ["Middle", "R19", "12 shells", "48 loops"],
    ["Lower", "R6", "16 shells", "64 loops"],
  ];
  bands.forEach((band, i) => {
    const yy = y + i * 70;
    const w = 120 + i * 50;
    body += `<rect x="${240 - w / 2}" y="${yy}" width="${w}" height="40" rx="16" fill="${greenSoft}" stroke="${green}" stroke-width="2"/>`;
    body += text(24, yy + 28, `${band[0]} ${band[1]}`, { size: 20, width: 140, fill: ink }).svg;
    body += text(300, yy + 28, band[2], { size: 20, width: 160, fill: burg }).svg;
  });
  return frame(
    "Three tiers",
    "Shells sit on the front loops of rounds 31, 19, and 6. They are not separate closed cones.",
    body,
    y + 240,
  );
}

function loop() {
  const h = heading("Hanging loop, off the hole");
  let y = h.y + 10;
  let body = h.svg;
  body += `<ellipse cx="240" cy="${y + 40}" rx="70" ry="28" fill="none" stroke="${green}" stroke-width="6"/>`;
  body += `<rect x="150" y="${y + 90}" width="180" height="50" rx="6" fill="#E7F0EA" stroke="${green}" stroke-width="2"/>`;
  body += text(240, y + 122, "16-st opening", { size: 20, anchor: "middle", width: 160, fill: ink }).svg;
  const note = text(24, y + 170, "Chain 22. Slip stitch in each of the next 21 chains. Sew both ends to the back. Do not stitch across the opening.", {
    size: 20,
    width: 432,
    fill: ink,
  });
  body += note.svg;
  return frame(
    "Hanging loop",
    "A chain of 22 with 21 slip stitches, sewn at two points on the back, clear of the 16-stitch top opening.",
    body,
    y + 170 + note.height + 24,
  );
}

function star() {
  const h = heading("Flat star, 10 sc center");
  let y = h.y + 8;
  let body = h.svg;
  body += `<circle cx="160" cy="${y + 80}" r="36" fill="none" stroke="${gold}" stroke-width="4"/>`;
  body += text(160, y + 86, "10 sc", { size: 20, anchor: "middle", width: 80, fill: ink }).svg;
  const note = text(24, y + 160, "Each point: chain 4, slip stitch in the second chain, sc in the next, hdc in the next, skip one center stitch, slip stitch in the next. Five points use all 10 center stitches. The star does not carry the tree.", {
    size: 20,
    width: 432,
    fill: ink,
  });
  body += note.svg;
  return frame(
    "Star motif",
    "A flat star from a 10-single-crochet center and five points. It is sewn on the front and does not hold the weight.",
    body,
    y + 160 + note.height + 24,
  );
}

function bow() {
  const h = heading("Optional bow, 12 sc by 5 rows");
  let y = h.y + 12;
  let body = h.svg;
  for (let i = 0; i < 5; i++) {
    body += `<rect x="80" y="${y + i * 26}" width="200" height="20" fill="${burg}" opacity="0.85"/>`;
  }
  const note = text(24, y + 160, "Chain 13. Single crochet 12, then four more rows of 12. Pinch the middle and wrap the tail 6 to 8 times. Bows are decoration. They do not hold the tree.", {
    size: 20,
    width: 432,
    fill: ink,
  });
  body += note.svg;
  return frame(
    "Bow rectangle",
    "An optional burgundy rectangle of 12 single crochet across and five rows, gathered at the center.",
    body,
    y + 160 + note.height + 24,
  );
}

function load() {
  const h = heading("In the top, out the trunk");
  let y = h.y + 8;
  let body = h.svg;
  const steps = [
    "1. Fold one thin, dry bag.",
    "2. Put it in the 16-stitch top.",
    "3. Guide an edge toward the trunk.",
    "4. Pull that one bag out of the 24-stitch opening.",
  ];
  steps.forEach((line, i) => {
    body += text(24, y + i * 40, line, { size: 22, width: 432, fill: ink }).svg;
  });
  body += text(24, y + 180, "This path has not been tried on a finished sample.", { size: 20, width: 432, fill: burg }).svg;
  return frame(
    "Bag path",
    "Fold a bag, insert it through the top, and pull it out through the brown trunk. Not tested on a sample.",
    body,
    y + 230,
  );
}

function trouble() {
  const h = heading("What to check");
  let y = h.y + 8;
  let body = h.svg;
  const lines = [
    "No front-loop ridge: R6, R19, or R31 was worked through both loops.",
    "Shell count off: each shell must use 4 front loops.",
    "Top closed: the loop or star was sewn across the 16 stitches.",
    "Too many bags fall out: that is a sample question, not a promise.",
  ];
  let yy = y;
  for (const line of lines) {
    const block = text(24, yy, line, { size: 20, width: 432, fill: ink });
    body += block.svg;
    yy += block.height + 16;
  }
  return frame(
    "Troubleshooting the tree",
    "Common count mistakes: missing back-loop rounds, a shell that does not use four loops, and a top that was sewn shut.",
    body,
    yy + 16,
  );
}

function stitches() {
  const h = heading("US stitches used here");
  let y = h.y + 8;
  let body = h.svg;
  const lines = [
    "sc: single crochet. One stitch in one stitch.",
    "inc: two sc in the same stitch. One stitch becomes two.",
    "dec: one sc across two stitches. Two stitches become one.",
    "dc: yarn over, insert, pull up, pull through two, pull through two.",
    "sl st: slip stitch. The join at the end of a round is not a stitch.",
  ];
  let yy = y;
  for (const line of lines) {
    const block = text(24, yy, line, { size: 20, width: 432, fill: ink });
    body += block.svg;
    yy += block.height + 14;
  }
  return frame(
    "Stitch glossary diagram",
    "US single crochet, increase, decrease, double crochet, and slip stitch, as used in this pattern.",
    body,
    yy + 12,
  );
}

write("ctbh-gauge.svg", gauge());
write("ctbh-cutaway.svg", cutaway());
write("ctbh-trunk-ring.svg", trunkRing());
write("ctbh-trunk-rounds.svg", trunkRounds());
write("ctbh-widening.svg", widening());
write("ctbh-blo.svg", blo());
write("ctbh-taper.svg", taper());
write("ctbh-shell.svg", shell());
write("ctbh-tiers.svg", tiers());
write("ctbh-loop.svg", loop());
write("ctbh-star.svg", star());
write("ctbh-bow.svg", bow());
write("ctbh-load.svg", load());
write("ctbh-trouble.svg", trouble());
write("ctbh-stitches.svg", stitches());
