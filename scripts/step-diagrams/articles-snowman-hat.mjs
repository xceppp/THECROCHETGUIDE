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

const files = {
  "snowman-hat-order.svg": card(
    "Order of the snowman hat",
    [
      "1. Rectangle: chain 42, then 40 half double crochet. 12 white, 28 purple.",
      "2. Repeat the two back-loop rows until the length is about 46.5 to 47 cm.",
      "3. Sew the short ends, white to white and purple to purple.",
      "4. Gather the purple top edge, about every second row-end.",
      "5. Embroider the wink, the open eye, the nose, and the smile.",
      "6. Tie on a pompom about 8 to 10 cm across.",
    ],
    "The hat is a flat rectangle, seamed into a tube, gathered at the purple edge, then given a face and a pompom. Row 1 is 12 white half double crochet and 28 purple half double crochet.",
  ),
  "snowman-hat-row1.svg": card(
    "Row 1, white band and purple crown",
    [
      "With white, chain 42. The chain-2 next to the hook is not a stitch.",
      "Half double crochet in the 3rd chain from the hook and in the next 11 chains.",
      "That is 12 white half double crochet.",
      "On the last white stitch, finish the yarn-over with purple.",
      "Half double crochet in each of the remaining 28 chains.",
      "Row 1 ends at 40 half double crochet. Chain 2 and turn. That chain 2 is not a stitch.",
    ],
    "Foundation chain 42. Skip the 2 chains nearest the hook. Row 1 is 12 white half double crochet, then 28 purple half double crochet, 40 stitches in all.",
  ),
  "snowman-hat-rows.svg": card(
    "Rows 2 and 3, back loop only",
    [
      "Row 2, wrong side: half double crochet in the back loop of each purple stitch.",
      "Change to white on the last yarn-over of the last purple stitch.",
      "Then 12 white half double crochet in the back loop. Chain 2 and turn.",
      "Row 3, right side: 12 white half double crochet in the back loop.",
      "Change to purple on the last yarn-over of the 12th white stitch.",
      "Then every remaining stitch in purple. Chain 2 and turn.",
      "Repeat rows 2 and 3. At the written gauge, about 56 rows reach 46.5 to 47 cm.",
    ],
    "Rows 2 and 3 are half double crochet in the back loop only. The color changes on the final yarn-over at the boundary between 12 white stitches and 28 purple stitches. Repeat until the row-worked length is about 46.5 to 47 cm, about 56 rows at 12 rows per 10 cm.",
  ),
  "snowman-hat-crown.svg": card(
    "Seam, then gather the crown",
    [
      "Fold so the short ends meet. White meets white. Purple meets purple.",
      "Sew through the edge loops. Try the tube on before you close the top.",
      "Turn wrong side out. Run purple yarn through the top edge.",
      "Pass through about every second row-end.",
      "Pull until the opening closes. Stitch across the gap on the inside.",
      "Turn right side out. The pompom covers this gather.",
    ],
    "Sew the short ends of the rectangle, then gather the purple top by running yarn through about every second row-end and pulling the opening closed.",
  ),
  "snowman-hat-face.svg": card(
    "Face on the white band",
    [
      "Center the face on the front, opposite the back seam.",
      "Open eye: a solid black oval or a small crocheted circle, about 1.5 to 2 cm.",
      "Wink: a curved black line about 2.5 to 3 cm, with 2 or 3 short lashes.",
      "Nose: orange satin stitches, or a tiny cone, about 1 to 1.5 cm wide.",
      "Smile: backstitch about 4 to 5 cm, one corner a little higher.",
      "Keep the tails inside the hat. No beads.",
    ],
    "The open eye is about 1.5 to 2 cm. The wink is about 2.5 to 3 cm. The nose is about 1 to 1.5 cm. The smile is about 4 to 5 cm. All of it sits on the white band, opposite the seam.",
  ),
};

const hook = (x, y) =>
  `<path d="M${x} ${y} H${x + 150}" fill="none" stroke="${C.terra}" stroke-width="5" stroke-linecap="round"/><path d="M${x + 150} ${y} q14 0 14 -16" fill="none" stroke="${C.terra}" stroke-width="5" stroke-linecap="round"/>`;

files["snowman-hat-hdc.svg"] = stack({
  title: "Half double crochet, hook moves",
  desc: "Three hook moves for US half double crochet. Yarn over before the hook enters the stitch. Pull up a loop so three loops sit on the hook. Yarn over and pull through all three at once. On row 1 the first stitch goes in the third chain from the hook.",
  steps: [
    {
      title: "Yarn over, then insert",
      caption: "Wrap the yarn once. Then put the hook into the third chain from the hook.",
      draw: (x, y) => ({
        svg: `${hook(x + 24, y + 28)}<path d="M${x + 70} ${y + 28} c0 -34 36 -34 36 0" fill="none" stroke="${C.yarn}" stroke-width="6" stroke-linecap="round"/><path d="M${x + 250} ${y + 8} q-20 20 -8 36" fill="none" stroke="${C.ink}" stroke-width="4"/><circle cx="${x + 246}" cy="${y + 46}" r="8" fill="none" stroke="${C.ink}" stroke-width="4"/>`,
        height: 70,
      }),
    },
    {
      title: "Three loops",
      caption: "Yarn over and pull up a loop. Three loops are on the hook.",
      draw: (x, y) => ({
        svg: `${hook(x + 24, y + 36)}${[0, 1, 2].map((i) => `<ellipse cx="${x + 70 + i * 32}" cy="${y + 36}" rx="10" ry="18" fill="none" stroke="${C.yarn}" stroke-width="5"/>`).join("")}`,
        height: 56,
      }),
    },
    {
      title: "One pull",
      caption: "Yarn over and pull through all three loops. One loop stays on the hook.",
      draw: (x, y) => ({
        svg: `${hook(x + 24, y + 28)}<ellipse cx="${x + 78}" cy="${y + 28}" rx="10" ry="18" fill="none" stroke="${C.yarn}" stroke-width="5"/><path d="M${x + 200} ${y + 28} H${x + 280}" fill="none" stroke="${C.sage}" stroke-width="4" marker-end="url(#ah)"/>`,
        height: 56,
      }),
    },
  ],
});

files["snowman-hat-blo.svg"] = stack({
  title: "Back loop only",
  desc: "The top of a stitch has two loops. The front loop is nearer you. The back loop is farther away. For this hat the hook goes under the back loop only, from row 2 on. The front loop stays unworked and makes the rib.",
  steps: [
    {
      title: "Two loops",
      caption: "Front loop nearer you. Back loop farther away.",
      draw: (x, y) => ({
        svg: `<path d="M${x + 40} ${y + 18} h220" fill="none" stroke="${C.yarn}" stroke-width="7" stroke-linecap="round"/><path d="M${x + 40} ${y + 46} h220" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/><text x="${x + 280}" y="${y + 24}" font-size="20" fill="${C.soft}">back</text><text x="${x + 280}" y="${y + 52}" font-size="20" fill="${C.soft}">front</text>`,
        height: 64,
      }),
    },
    {
      title: "Where the hook goes",
      caption: "Under the back loop only. Leave the front loop on the fabric.",
      draw: (x, y) => ({
        svg: `<path d="M${x + 40} ${y + 16} h220" fill="none" stroke="${C.yarn}" stroke-width="7" stroke-linecap="round"/><path d="M${x + 40} ${y + 48} h220" fill="none" stroke="${C.ink}" stroke-width="7" stroke-linecap="round"/><path d="M${x + 120} ${y + 78} L${x + 168} ${y + 8}" fill="none" stroke="${C.terra}" stroke-width="5" stroke-linecap="round"/>`,
        height: 88,
      }),
    },
  ],
});

files["snowman-hat-color.svg"] = stack({
  title: "Color change on the last yarn-over",
  desc: "Half double crochet still has three loops before the closing yarn-over. Drop the old color, yarn over with the new color, and pull through all three. The stitch stays the old color. The loop left on the hook is the new color. On this hat that happens at the white and purple boundary.",
  steps: [
    {
      title: "Stop at three loops",
      caption: "The last stitch of the old color is open. Three loops, all the old color.",
      draw: (x, y) => ({
        svg: `${hook(x + 24, y + 36)}${[0, 1, 2].map((i) => `<ellipse cx="${x + 70 + i * 32}" cy="${y + 36}" rx="10" ry="18" fill="none" stroke="${C.yarn}" stroke-width="5"/>`).join("")}`,
        height: 56,
      }),
    },
    {
      title: "Yarn over in the new color",
      caption: "Drop the old yarn. Wrap the new color over the hook.",
      draw: (x, y) => ({
        svg: `${hook(x + 24, y + 40)}${[0, 1, 2].map((i) => `<ellipse cx="${x + 64 + i * 28}" cy="${y + 40}" rx="9" ry="16" fill="none" stroke="${C.yarn}" stroke-width="5"/>`).join("")}<path d="M${x + 210} ${y + 40} c0 -30 34 -30 34 0" fill="none" stroke="${C.sage}" stroke-width="6" stroke-linecap="round"/>`,
        height: 64,
      }),
    },
    {
      title: "Pull through all three",
      caption: "One new-color loop stays on the hook. The finished stitch is the old color.",
      draw: (x, y) => ({
        svg: `${hook(x + 24, y + 28)}<ellipse cx="${x + 78}" cy="${y + 28}" rx="10" ry="18" fill="none" stroke="${C.sage}" stroke-width="5"/>`,
        height: 52,
      }),
    },
  ],
});

for (const [name, svg] of Object.entries(files)) {
  writeFileSync(new URL(`../../public/diagrams/${name}`, import.meta.url), svg);
  console.log(name);
}
