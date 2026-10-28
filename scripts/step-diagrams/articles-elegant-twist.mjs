import { writeFileSync } from "node:fs";
import { frame, text, stack, colors as C } from "./lib.mjs";

function card(title, lines, desc) {
  let y = 36;
  let body = "";
  const heading = text(24, y, title, { size: 26, weight: "bold", width: 432 });
  body += heading.svg;
  y += heading.height + 18;
  for (const line of lines) {
    const block = text(24, y, line, { size: 22, width: 432 });
    body += block.svg;
    y += block.height + 12;
  }
  return frame(title, desc, body, y + 20);
}

const hook = (x, y) =>
  `<path d="M${x} ${y} H${x + 150}" fill="none" stroke="${C.terra}" stroke-width="5" stroke-linecap="round"/><path d="M${x + 150} ${y} q14 0 14 -16" fill="none" stroke="${C.terra}" stroke-width="5" stroke-linecap="round"/>`;

const files = {
  "elegant-twist-order.svg": card(
    "Order of the twist ear warmer",
    [
      "1. Chain 17. Row 1 is 16 half double crochet.",
      "2. Work half double crochet in the back loop only.",
      "3. Small 90 rows, Medium 95, Large 103.",
      "4. Fold each short end in half lengthwise.",
      "5. Nest the folds so the four layers alternate.",
      "6. Sew through all four layers. Turn right side out.",
    ],
    "The ear warmer is a flat rectangle of 16 half double crochet. After the row count for the size, the short ends are folded, nested, sewn, and turned to form the front twist.",
  ),
  "elegant-twist-row1.svg": card(
    "Row 1, chain 17 for 16 stitches",
    [
      "Chain 17.",
      "Half double crochet in the second chain from the hook.",
      "Half double crochet in each remaining chain.",
      "That is 16 half double crochet.",
      "Chain 1 and turn. The chain 1 is not a stitch.",
    ],
    "Foundation chain 17. The first half double crochet goes in the second chain from the hook. Row 1 ends at 16 stitches. The turning chain does not count.",
  ),
  "elegant-twist-sizes.svg": card(
    "Row counts at the written gauge",
    [
      "Gauge: 16 half double crochet and 20 rows in 10 cm.",
      "Small: 90 rows. Target about 18 in around.",
      "Medium: 95 rows. Target about 19 in around.",
      "Large: 103 rows. Target about 20.6 in around.",
      "Width stays about 4 in when the stitch count is 16.",
      "Leave a sewing tail of about 18 to 24 in.",
    ],
    "At 16 stitches and 20 rows per 10 cm, Small is 90 rows, Medium is 95 rows, and Large is 103 rows. The band width is about 4 inches.",
  ),
};

files["elegant-twist-blo.svg"] = stack({
  title: "Half double crochet, back loop only",
  desc: "Yarn over, insert the hook under the back loop only, pull up a loop so three loops sit on the hook, then yarn over and pull through all three. The front loop stays unworked and makes the rib.",
  steps: [
    {
      title: "Yarn over, then the back loop",
      caption: "Wrap once. Put the hook under the farther loop only.",
      draw: (x, y) => ({
        svg: `${hook(x + 24, y + 40)}<path d="M${x + 40} ${y + 16} h200" fill="none" stroke="${C.yarn}" stroke-width="7" stroke-linecap="round"/><path d="M${x + 40} ${y + 48} h200" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/><path d="M${x + 120} ${y + 78} L${x + 168} ${y + 8}" fill="none" stroke="${C.terra}" stroke-width="5" stroke-linecap="round"/><text x="${x + 260}" y="${y + 22}" font-size="20" fill="${C.soft}">back</text><text x="${x + 260}" y="${y + 54}" font-size="20" fill="${C.soft}">front</text>`,
        height: 90,
      }),
    },
    {
      title: "Three loops, then one pull",
      caption: "Pull up a loop. Yarn over and pull through all three.",
      draw: (x, y) => ({
        svg: `${hook(x + 24, y + 36)}${[0, 1, 2].map((i) => `<ellipse cx="${x + 70 + i * 32}" cy="${y + 36}" rx="10" ry="18" fill="none" stroke="${C.yarn}" stroke-width="5"/>`).join("")}`,
        height: 56,
      }),
    },
  ],
});

files["elegant-twist-fold.svg"] = stack({
  title: "Fold, nest, then sew",
  desc: "Fold each short end in half lengthwise. Nest the folds so the layers alternate first, second, first, second. Sew through all four raw edges, then turn right side out.",
  steps: [
    {
      title: "Fold both short ends",
      caption: "Bring the top and bottom corners of each short end together.",
      draw: (x, y) => ({
        svg: `<rect x="${x + 40}" y="${y + 10}" width="140" height="70" fill="none" stroke="${C.yarn}" stroke-width="4"/><path d="M${x + 40} ${y + 45} H${x + 180}" stroke="${C.terra}" stroke-width="3" stroke-dasharray="6 4"/><rect x="${x + 240}" y="${y + 10}" width="140" height="70" fill="none" stroke="${C.ink}" stroke-width="4"/><path d="M${x + 240} ${y + 45} H${x + 380}" stroke="${C.terra}" stroke-width="3" stroke-dasharray="6 4"/>`,
        height: 90,
      }),
    },
    {
      title: "Nest four layers",
      caption: "First end, second end, first end, second end. Align the raw edges.",
      draw: (x, y) => ({
        svg: [0, 1, 2, 3]
          .map(
            (i) =>
              `<rect x="${x + 80}" y="${y + 8 + i * 18}" width="260" height="14" fill="${i % 2 ? C.deep : "#e9d6c3"}" stroke="${C.ink}" stroke-width="2"/>`,
          )
          .join(""),
        height: 90,
      }),
    },
    {
      title: "Sew, then turn",
      caption: "Sew through all four layers. Turn right side out to show the twist.",
      draw: (x, y) => ({
        svg: `<path d="M${x + 60} ${y + 40} H${x + 320}" fill="none" stroke="${C.terra}" stroke-width="5" stroke-linecap="round"/><path d="M${x + 190} ${y + 10} V${y + 70}" fill="none" stroke="${C.sage}" stroke-width="4" marker-end="url(#ah)"/>`,
        height: 80,
      }),
    },
  ],
});

for (const [name, svg] of Object.entries(files)) {
  writeFileSync(new URL(`../../public/diagrams/${name}`, import.meta.url), svg);
  console.log(name);
}
