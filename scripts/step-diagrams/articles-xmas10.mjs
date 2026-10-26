// Diagrams for the ten Christmas ornaments. Every count is from that article.
import fs from "node:fs";
import { frame, heading, profile, roundChart, sixInc, text, colors as C } from "./lib.mjs";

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

function lines(title, rows, note, desc) {
  const h = heading(null, title);
  let body = h.svg;
  let y = h.y + 8;
  rows.forEach((row, i) => {
    const label = text(72, 0, row[0], { size: 22, weight: "bold", width: 160 });
    const detail = text(220, 0, row[1], { size: 20, fill: C.ink, width: 230 });
    const ph = Math.max(52, label.height, detail.height) + 16;
    body += `<rect x="16" y="${y}" width="448" height="${ph}" rx="10" fill="${i % 2 ? C.paper : C.deep}" stroke="${C.rule}"/>`;
    body += `<circle cx="42" cy="${y + 28}" r="16" fill="${C.terra}"/><text x="42" y="${y + 35}" font-size="20" fill="#fff" text-anchor="middle" font-weight="bold">${i + 1}</text>`;
    body += text(72, y + 32, row[0], { size: 22, weight: "bold", width: 140 }).svg;
    body += text(220, y + 32, row[1], { size: 20, width: 230 }).svg;
    y += ph + 8;
  });
  if (note) {
    const t = text(20, y + 8, note, { size: 20, fill: C.soft });
    body += t.svg;
    y += t.height + 8;
  }
  return frame(title, desc, body, y + 12);
}

function sphere(title, rounds, note, desc) {
  return roundChart({
    title,
    rounds,
    current: rounds.length - 1,
    note,
    desc,
  });
}

const gbBody = sixInc(5);
const gbHead = sixInc(3);

write(
  "xmas10-order.svg",
  lines(
    "Ten ornaments, one order",
    [
      ["Gingerbread", "Two circles, head, four straps."],
      ["Tree", "Two triangles and a trunk."],
      ["Snowman", "Body, head, scarf, hat."],
      ["Reindeer", "Head, muzzle, ears, antlers."],
      ["Santa", "Head, beard, pointed hat."],
      ["Candy cane", "Striped tube, then the bend."],
      ["Stocking", "Two L panels and a cuff."],
      ["Gift", "Six squares into a cube."],
      ["Angel", "Bell, head, wings, halo."],
      ["Snowflake", "Six points, then block."],
    ],
    "Flat pieces are turned. Stuffed rounds are a spiral unless a line says join.",
    "Work the ten ornaments as gingerbread, tree, snowman, reindeer, Santa, candy cane, stocking, gift, angel, then snowflake.",
  ),
);

write(
  "xmas10-hanger.svg",
  lines(
    "Hanging loop",
    [
      ["Chain", "ch 20."],
      ["Return", "19 sl st back along the chain."],
      ["Sew", "Both ends into the top stitches."],
    ],
    "Sew into the body, not into an antler, wing, halo, or hat alone.",
    "A hanging loop is chain 20, then 19 slip stitches back. Fold it and sew both ends into the top of the ornament.",
  ),
);

write(
  "xmas10-gb-body.svg",
  sphere(
    "Gingerbread body",
    gbBody,
    "Make two circles. Join them with sc through both layers. About 30 joining stitches.",
    "Gingerbread body. Round 1 is 6 single crochet. Round 2 is 12. Round 3 is 18. Round 4 is 24. Round 5 is 30.",
  ),
);

write(
  "xmas10-gb-head.svg",
  sphere(
    "Gingerbread head",
    gbHead,
    "Join the two head circles, then sew the lower edge onto the body.",
    "Gingerbread head. Round 1 is 6 single crochet. Round 2 is 12. Round 3 is 18.",
  ),
);

write(
  "xmas10-gb-limbs.svg",
  lines(
    "Arms, legs, and bow",
    [
      ["Each arm", "ch 9, then 8 sc, turn, 8 sc."],
      ["Each leg", "ch 10, then 9 sc, turn, 9 sc."],
      ["Bow", "ch 9, then 8 sc for 3 rows."],
    ],
    "Make two arms and two legs. Sew each strap across at least three stitches.",
    "Each gingerbread arm is chain 9 and two rows of 8 single crochet. Each leg is chain 10 and two rows of 9 single crochet. The bow is chain 9 and three rows of 8 single crochet.",
  ),
);

write(
  "xmas10-tree.svg",
  profile({
    title: "Tree panel",
    rounds: Array.from({ length: 15 }, (_, i) => ({ n: i + 1, count: i + 1 })),
    note: "Row 1 is 1 sc. Each later row adds 1 stitch at the start, through row 15 at 15 sc. Make two panels.",
    desc: "Christmas tree panel. Rows 1 through 15 end with 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, and 15 single crochet.",
  }),
);

write(
  "xmas10-tree-trunk.svg",
  lines(
    "Trunk and join",
    [
      ["Trunk", "ch 6, then 5 sc for 4 rows."],
      ["Second trunk", "Optional, for a padded base."],
      ["Join", "Sc through both green panels."],
    ],
    "Leave about 1 to 2 cm of trunk below the green edge.",
    "The trunk is chain 6 and four rows of 5 single crochet. Join the two green panels with single crochet and set the trunk at the bottom.",
  ),
);

const snowBody = [
  ...sixInc(4),
  { label: "Rounds 5–8", seq: "sc", times: 24, count: 24, text: "24 sc each round" },
  { label: "Round 9", seq: "2sc,dec", times: 6, count: 18, text: "[2 sc, dec] × 6" },
  { label: "Round 10", seq: "sc,dec", times: 6, count: 12, text: "[sc, dec] × 6" },
  { label: "Round 11", seq: "dec", times: 6, count: 6, text: "dec × 6" },
];
// sixInc(4) already includes round 4 at 24. Rounds 5-8 label is one chart row that uses 24. Good.
// But the label "Rounds 5–8" is one round in the checker, which is correct for the stitch math of one of those rounds.

write(
  "xmas10-snow-body.svg",
  sphere(
    "Snowman body",
    snowBody,
    "Stuff before the last decreases. Close the 6-stitch hole.",
    "Snowman body. Increase from 6 to 24, work 24 single crochet, then decrease 18, 12, 6.",
  ),
);

const snowHead = [
  ...sixInc(3),
  { label: "Rounds 4–7", seq: "sc", times: 18, count: 18, text: "18 sc each round" },
  { label: "Round 8", seq: "sc,dec", times: 6, count: 12, text: "[sc, dec] × 6" },
  { label: "Round 9", seq: "dec", times: 6, count: 6, text: "dec × 6" },
];

write(
  "xmas10-snow-head.svg",
  sphere(
    "Snowman head",
    snowHead,
    "Sew the closed head centered on the body.",
    "Snowman head. Increase to 18, work 18 single crochet, then decrease to 12 and 6.",
  ),
);

write(
  "xmas10-snow-hat.svg",
  lines(
    "Scarf and hat",
    [
      ["Scarf", "ch 26, then 25 sc for 2 rows."],
      ["Hat R1–R2", "6 sc, then inc × 6 (12)."],
      ["Hat R3", "12 sc in the back loop only."],
      ["Hat R4–R5", "12 sc each round."],
      ["Hat R6", "Front loop, inc in every st (24)."],
    ],
    "Sew the hat to the head. Put the hanger through the hat and the head.",
    "The scarf is chain 26 and two rows of 25 single crochet. The hat grows 6, 12, stays at 12, then increases to 24 in the front loop.",
  ),
);

const deerHead = [
  ...sixInc(4),
  { label: "Rounds 5–9", seq: "sc", times: 24, count: 24, text: "24 sc each round" },
  { label: "Round 10", seq: "2sc,dec", times: 6, count: 18, text: "[2 sc, dec] × 6" },
  { label: "Round 11", seq: "sc,dec", times: 6, count: 12, text: "[sc, dec] × 6" },
  { label: "Round 12", seq: "dec", times: 6, count: 6, text: "dec × 6" },
];

write(
  "xmas10-deer-head.svg",
  sphere(
    "Reindeer head",
    deerHead,
    "The muzzle is a separate 12-stitch circle sewn on the front.",
    "Reindeer head. Increase to 24, work 24 single crochet, then decrease 18, 12, 6.",
  ),
);

write(
  "xmas10-deer-parts.svg",
  lines(
    "Muzzle, ears, antlers",
    [
      ["Muzzle", "6 sc, then inc × 6 (12)."],
      ["Each ear", "ch 5, then sc, hdc, hdc, sc."],
      ["Each antler", "ch 10, with two slip-stitch branches."],
      ["Branches", "ch 4 back 3, then ch 3 back 2."],
    ],
    "Sew the hanger into the head, not into an antler.",
    "The muzzle ends at 12 stitches. Each ear is chain 5 worked as single, half double, half double, single. Each antler starts with chain 10 and two short branches.",
  ),
);

write(
  "xmas10-santa-beard.svg",
  lines(
    "Santa beard",
    [
      ["Start", "ch 12, then 11 sc."],
      ["Row 2", "dec, 7 sc, dec (9)."],
      ["Row 3", "dec, 5 sc, dec (7)."],
      ["Row 4", "dec, 3 sc, dec (5)."],
      ["Row 5", "dec, sc, dec (3)."],
      ["Row 6", "sc3tog (1)."],
    ],
    "The wide edge sits on the face. The single stitch points down.",
    "The beard starts at 11 single crochet and decreases to 9, 7, 5, 3, then 1.",
  ),
);

write(
  "xmas10-santa-hat.svg",
  profile({
    title: "Santa hat",
    rounds: [
      { n: 1, count: 4 },
      { n: 2, count: 4 },
      { n: 3, count: 6 },
      { n: 4, count: 6 },
      { n: 5, count: 8 },
      { n: 6, count: 8 },
      { n: 7, count: 10 },
      { n: 8, count: 12 },
      { n: 9, count: 18 },
      { n: 10, count: 24 },
      { n: 11, count: 24 },
      { n: 12, count: 24 },
      { n: 13, count: 24, shown: "24 white" },
      { n: 14, count: 24, shown: "24 white" },
    ],
    note: "Rounds 13 and 14 are the white brim. The earlier rounds are red.",
    desc: "Santa hat stitch counts: 4, 4, 6, 6, 8, 8, 10, 12, 18, 24, then 24 red and 24 white.",
  }),
);

write(
  "xmas10-cane.svg",
  lines(
    "Candy cane tube",
    [
      ["Round 1", "6 sc in a magic ring."],
      ["Round 2", "[sc, inc] × 3 (9)."],
      ["After that", "9 sc for every round."],
      ["Stripes", "R1–R5 red, then 3 white / 3 red."],
      ["Length", "Through round 35, ending red."],
      ["Curve", "Stitch the inside of the bend."],
    ],
    "Close the last 9 stitches. Do not leave a wire exposed.",
    "The candy cane starts at 6, increases to 9, then stays at 9 stitches through round 35. Rounds 1 through 5 are red. From round 6 the color changes every three rounds and the last round is red.",
  ),
);

write(
  "xmas10-stocking.svg",
  lines(
    "Stocking panel",
    [
      ["Rows 1–9", "10 sc. The leg is a rectangle."],
      ["After row 9", "ch 7 at the end, for the toe."],
      ["Row 10", "6 sc in the chains, then 10 sc (16)."],
      ["Rows 11–12", "16 sc."],
      ["Row 13", "dec, 12 sc, dec (14)."],
      ["Row 14", "dec, 10 sc, dec (12)."],
    ],
    "Make two panels that point the same way. Leave the top open.",
    "The stocking leg is 9 rows of 10 single crochet. The foot becomes 16, then 14, then 12.",
  ),
);

write(
  "xmas10-gift.svg",
  lines(
    "Gift cube",
    [
      ["Each face", "ch 9, then 8 sc for 8 rows."],
      ["Count", "Six equal squares."],
      ["Sides", "Sew four squares into a ring."],
      ["Ends", "Sew the base, then the lid."],
      ["Ribbon", "Two strips: ch 28, then 27 sc."],
      ["Bow", "ch 11, then 10 sc for 3 rows."],
    ],
    "Measure the ribbon on the finished cube before you trim it.",
    "Each gift face is 8 single crochet by 8 rows. Six faces make the cube. Each ribbon is chain 28 and 27 single crochet. The bow is three rows of 10.",
  ),
);

write(
  "xmas10-angel-dress.svg",
  profile({
    title: "Angel dress",
    rounds: [
      { n: 1, count: 6 },
      { n: 2, count: 12 },
      { n: 3, count: 12 },
      { n: 4, count: 18 },
      { n: 5, count: 18 },
      { n: 6, count: 24 },
      { n: 7, count: 24 },
      { n: 8, count: 24 },
      { n: 9, count: 24 },
      { n: 10, count: 30 },
      { n: 11, count: 30 },
    ],
    note: "The wide edge stays open. Do not stuff the skirt.",
    desc: "Angel dress counts: 6, 12, 12, 18, 18, 24 for four rounds, then 30 and 30. The bottom stays open.",
  }),
);

write(
  "xmas10-angel-wings.svg",
  lines(
    "Head, wings, halo",
    [
      ["Head", "6, 12, 18, then 18 for 3 rounds."],
      ["Close head", "[sc, dec] × 6 (12), then dec × 6 (6)."],
      ["Each wing", "6 sc, then 8, then 10, then 10."],
      ["Halo", "ch 15, join with a slip stitch."],
    ],
    "Sew the hanger at the head and dress, not on the halo alone.",
    "The angel head increases to 18 and closes to 6. Each wing is 6, 8, 10, and 10 single crochet. The halo is a chain-15 ring.",
  ),
);

write(
  "xmas10-flake.svg",
  lines(
    "Snowflake rounds",
    [
      ["Round 1", "[sc, ch 2] × 6. Six chain-2 spaces."],
      ["Round 2", "[sc, ch 3, sc] in each space, ch 1 between."],
      ["Round 3", "[sc, ch 5, sc] in each point, ch 2 between."],
      ["Round 4", "sc, hdc, dc, ch 3, picot, dc, hdc, sc."],
      ["Bridges", "One slip stitch in each chain-2."],
      ["Check", "Six points before you fasten off."],
    ],
    "Block all six points. Sew the loop through one point more than once.",
    "Snowflake round 1 has 6 single crochet and 6 chain-2 spaces. Round 2 makes 6 chain-3 points. Round 3 makes 6 chain-5 loops. Round 4 edges each point and slip stitches the bridges.",
  ),
);
