/**
 * Step diagrams for the compact stacked-ring towel holder.
 * They show the move. They do not assign a chain count or a row count.
 */
import fs from "node:fs";
import path from "node:path";
import { frame, text } from "./step-diagrams/lib.mjs";

const outDir = path.resolve("public/diagrams");
const rose = "#B77983";
const roseDeep = "#8F5362";
const wood = "#E4CBA8";
const hook = "#b0604a";
const yarn = "#6b4428";
const ink = "#51413C";
const soft = "#6d635a";

function write(name, svg) {
  fs.writeFileSync(path.join(outDir, name), svg);
  const h = Number(svg.match(/viewBox="0 0 480 (\d+)"/)[1]);
  console.log(name, h);
}

function titleBlock(step, title) {
  const badge = `<circle cx="36" cy="40" r="20" fill="${hook}"/><text x="36" y="48" font-size="22" fill="#fff" text-anchor="middle" font-weight="bold">${step}</text>`;
  const t = text(68, 48, title, { size: 24, weight: "bold", width: 390, fill: ink });
  return { svg: badge + t.svg, y: Math.max(72, 36 + t.height) };
}

function hookPath(x, y) {
  return `<path d="M${x} ${y} H${x + 150} q22 0 22 -24 q0 -22 -22 -22" fill="none" stroke="${hook}" stroke-width="6" stroke-linecap="round"/>`;
}

function slip() {
  const h = titleBlock("1", "Slip knot");
  let y = h.y + 70;
  let body = h.svg;
  body += `<ellipse cx="150" cy="${y}" rx="46" ry="32" fill="none" stroke="${yarn}" stroke-width="6"/>`;
  body += `<path d="M150 ${y - 32} C190 ${y - 70} 230 ${y - 10} 200 ${y + 8}" fill="none" stroke="${yarn}" stroke-width="6" stroke-linecap="round"/>`;
  body += hookPath(168, y + 6);
  const cap = text(24, y + 90, "The slip knot sits on the hook. It is not counted as a stitch.", {
    size: 22,
    width: 432,
    fill: ink,
  });
  body += cap.svg;
  return frame(
    "Slip knot",
    "A slip knot on the hook. It is not a stitch in the foundation count.",
    body,
    y + 90 + cap.height + 24,
  );
}

function chain() {
  const h = titleBlock("2", "Make a chain");
  let y = h.y + 56;
  let body = h.svg;
  body += `<circle cx="36" cy="${y}" r="8" fill="${yarn}"/>`;
  body += text(24, y + 36, "start", { size: 20, fill: soft, width: 80 }).svg;
  for (let i = 0; i < 7; i++) {
    const x = 78 + i * 48;
    body += `<ellipse cx="${x}" cy="${y}" rx="16" ry="10" fill="none" stroke="${i === 6 ? hook : yarn}" stroke-width="4"/>`;
  }
  body += hookPath(360, y);
  const cap = text(24, y + 70, "Yarn over and pull through the loop. Each pull is one chain. The number of chains for this strap is not set.", {
    size: 22,
    width: 432,
    fill: ink,
  });
  body += cap.svg;
  return frame(
    "Foundation chain",
    "How to make a chain. The drawing does not set the chain count for the strap.",
    body,
    y + 70 + cap.height + 24,
  );
}

function insert() {
  const h = titleBlock("3", "Yarn over, then insert");
  let y = h.y + 80;
  let body = h.svg;
  body += hookPath(70, y);
  body += `<ellipse cx="150" cy="${y - 8}" rx="18" ry="11" fill="none" stroke="${yarn}" stroke-width="5"/>`;
  body += `<ellipse cx="250" cy="${y - 4}" rx="16" ry="10" fill="none" stroke="${yarn}" stroke-width="5"/>`;
  const cap = text(24, y + 56, "Yarn over first. Then put the hook through the chain, or through both loops of the stitch.", {
    size: 22,
    width: 432,
    fill: ink,
  });
  body += cap.svg;
  return frame(
    "Insert the hook for half double crochet",
    "Yarn over, then insert the hook. US half double crochet.",
    body,
    y + 56 + cap.height + 24,
  );
}

function loops() {
  const h = titleBlock("4", "Three loops on the hook");
  let y = h.y + 90;
  let body = h.svg;
  body += hookPath(70, y);
  for (let n = 0; n < 3; n++) {
    body += `<path d="M118 ${y - 18 - n * 16} q16 -10 32 0" fill="none" stroke="${yarn}" stroke-width="5" stroke-linecap="round"/>`;
  }
  const cap = text(24, y + 48, "Yarn over and pull a loop through. Three loops are on the hook.", {
    size: 22,
    width: 432,
    fill: ink,
  });
  body += cap.svg;
  return frame(
    "Three loops on the hook",
    "After the pull-up, a US half double crochet has three loops on the hook.",
    body,
    y + 48 + cap.height + 24,
  );
}

function finish() {
  const h = titleBlock("5", "Pull through all three");
  let y = h.y + 80;
  let body = h.svg;
  body += hookPath(70, y);
  body += `<ellipse cx="140" cy="${y - 12}" rx="18" ry="11" fill="none" stroke="${yarn}" stroke-width="5"/>`;
  const cap = text(24, y + 48, "Yarn over once more and pull through all three loops. One loop stays. That is one half double crochet.", {
    size: 22,
    width: 432,
    fill: ink,
  });
  body += cap.svg;
  return frame(
    "Finish one half double crochet",
    "Pull through all three loops. One loop left on the hook is one US half double crochet.",
    body,
    y + 48 + cap.height + 24,
  );
}

function turn() {
  const h = titleBlock("6", "Chain 1 and turn");
  let y = h.y + 24;
  let body = h.svg;
  body += `<rect x="70" y="${y}" width="340" height="36" rx="6" fill="#f3dfd6"/>`;
  for (let i = 0; i < 8; i++) {
    const x = 92 + i * 38;
    body += `<path d="M${x} ${y + 26} v-16 M${x - 8} ${y + 18} h16" stroke="${roseDeep}" stroke-width="3" stroke-linecap="round"/>`;
  }
  body += `<path d="M400 ${y + 8} q28 -28 20 24" fill="none" stroke="${hook}" stroke-width="5" stroke-linecap="round"/>`;
  const cap = text(24, y + 80, "Chain 1, then turn the work. That chain is not a stitch. The first half double crochet goes into the first stitch.", {
    size: 22,
    width: 432,
    fill: ink,
  });
  body += cap.svg;
  return frame(
    "Turn the row",
    "Chain 1 and turn. The chain does not count. The first stitch is the first half double crochet.",
    body,
    y + 80 + cap.height + 24,
  );
}

function rows() {
  const h = titleBlock("9", "Same count every row");
  let y = h.y + 16;
  let body = h.svg;
  for (let r = 0; r < 4; r++) {
    const ry = y + r * 36;
    body += `<rect x="70" y="${ry}" width="300" height="28" rx="4" fill="${rose}" opacity="${0.45 + r * 0.15}"/>`;
  }
  const cap = text(24, y + 170, "Half double crochet across, both loops. The row you just finished and the next row must have the same number of stitches. That number is not set yet.", {
    size: 22,
    width: 432,
    fill: ink,
  });
  body += cap.svg;
  return frame(
    "Rows of the strap",
    "Each row of the strap is half double crochet through both loops, with the same stitch count. The count is not set.",
    body,
    y + 170 + cap.height + 24,
  );
}

function gauge() {
  const h = titleBlock("7", "Measure the center");
  let y = h.y + 16;
  let body = h.svg;
  body += `<rect x="70" y="${y}" width="340" height="120" rx="8" fill="${rose}"/>`;
  body += `<path d="M120 ${y + 148} H360" stroke="${hook}" stroke-width="3" marker-end="url(#ah)" marker-start="url(#ah)"/>`;
  body += text(240, y + 186, "10 cm, in the center. Do not stretch.", { size: 22, anchor: "middle", width: 400, fill: ink }).svg;
  const cap = text(24, y + 230, "Write down how many stitches and how many rows sit in that 10 cm. This drawing does not set the strap width.", {
    size: 22,
    width: 432,
    fill: ink,
  });
  body += cap.svg;
  return frame(
    "Where to measure the swatch",
    "Measure the center 10 cm of the swatch without stretching. Record the stitches and rows.",
    body,
    y + 230 + cap.height + 24,
  );
}

function bands() {
  const h = titleBlock("8", "Three bands");
  let y = h.y + 12;
  let body = h.svg;
  body += `<rect x="150" y="${y}" width="140" height="56" fill="#E7C2C8"/>`;
  body += `<rect x="150" y="${y + 56}" width="140" height="120" fill="${rose}"/>`;
  body += `<rect x="150" y="${y + 176}" width="140" height="56" fill="#E7C2C8"/>`;
  body += text(310, y + 36, "Top rows", { size: 22, width: 150, fill: ink }).svg;
  body += text(310, y + 120, "Center", { size: 22, width: 150, fill: ink }).svg;
  body += text(310, y + 210, "Bottom rows", { size: 22, width: 150, fill: ink }).svg;
  const cap = text(24, y + 270, "The pale bands fold over the rings. How many rows each band needs is not set.", {
    size: 22,
    width: 432,
    fill: ink,
  });
  body += cap.svg;
  return frame(
    "Strap bands",
    "The strap has a top allowance, a center, and a bottom allowance. Row counts are not set.",
    body,
    y + 270 + cap.height + 24,
  );
}

function topPlace() {
  const h = titleBlock("10", "Top ring, lower arc");
  let y = h.y + 8;
  let body = h.svg;
  body += `<path d="M240 ${y} v28" stroke="${ink}" stroke-width="8" stroke-linecap="round"/>`;
  body += `<circle cx="240" cy="${y + 18}" r="6" fill="${ink}"/>`;
  body += `<circle cx="240" cy="${y + 110}" r="58" fill="none" stroke="${wood}" stroke-width="16"/>`;
  body += `<path d="M188 ${y + 124} A58 58 0 0 0 292 ${y + 124} L292 ${y + 150} L188 ${y + 150} Z" fill="${rose}"/>`;
  body += `<rect x="196" y="${y + 150}" width="88" height="90" fill="${rose}"/>`;
  const cap = text(24, y + 270, "The hook passes through bare wood. The strap covers only the lower arc. Do not stitch through the ring.", {
    size: 22,
    width: 432,
    fill: ink,
  });
  body += cap.svg;
  return frame(
    "Place the top ring",
    "The top ring hangs on the hook. Fabric covers the lower arc. The upper arc stays bare.",
    body,
    y + 270 + cap.height + 24,
  );
}

function topSew() {
  const h = titleBlock("11", "Sew the top fold");
  let y = h.y + 20;
  let body = h.svg;
  body += `<rect x="120" y="${y}" width="200" height="28" rx="4" fill="${rose}"/>`;
  body += `<rect x="120" y="${y + 40}" width="200" height="28" rx="4" fill="${roseDeep}"/>`;
  body += `<path d="M150 ${y + 68} C170 ${y - 10} 210 ${y - 10} 230 ${y + 20}" fill="none" stroke="${ink}" stroke-width="3"/>`;
  body += text(250, y + 24, "needle", { size: 20, fill: soft, width: 120 }).svg;
  const cap = text(24, y + 110, "Fold the top rows over the lower arc and sew the fold to the back of the strap. The stitches go through fabric only.", {
    size: 22,
    width: 432,
    fill: ink,
  });
  body += cap.svg;
  return frame(
    "Sew the top ring in place",
    "The top fold is sewn to the back of the strap. The stitches do not go through the wood.",
    body,
    y + 110 + cap.height + 24,
  );
}

function bottom() {
  const h = titleBlock("12", "Bottom ring, upper arc");
  let y = h.y + 10;
  let body = h.svg;
  body += `<rect x="196" y="${y}" width="88" height="80" fill="${rose}"/>`;
  body += `<circle cx="240" cy="${y + 150}" r="58" fill="none" stroke="${wood}" stroke-width="16"/>`;
  body += `<path d="M188 ${y + 136} A58 58 0 0 1 292 ${y + 136} L292 ${y + 112} L188 ${y + 112} Z" fill="${rose}"/>`;
  const cap = text(24, y + 240, "The strap covers the upper arc. The lower half stays open for the towel. Sew the fold the same way, through fabric only.", {
    size: 22,
    width: 432,
    fill: ink,
  });
  body += cap.svg;
  return frame(
    "Place the bottom ring",
    "The bottom ring takes the towel. Fabric covers the upper arc. The lower half stays open.",
    body,
    y + 240 + cap.height + 24,
  );
}

function weave() {
  const h = titleBlock("13", "Weave the tail");
  let y = h.y + 16;
  let body = h.svg;
  body += `<rect x="80" y="${y + 20}" width="320" height="70" rx="6" fill="${rose}"/>`;
  body += `<path d="M120 ${y + 70} q40 -36 70 0 q30 30 60 0 q30 -28 50 0" fill="none" stroke="${ink}" stroke-width="3"/>`;
  const cap = text(24, y + 130, "After the rings are on, run the tail through the back of the stitches, then back on itself. Do not run it through the wood.", {
    size: 22,
    width: 432,
    fill: ink,
  });
  body += cap.svg;
  return frame(
    "Hide the yarn tail",
    "Weave the tail through the back of the strap after the rings are attached. Do not pass it through the wood.",
    body,
    y + 130 + cap.height + 24,
  );
}

function towel() {
  const h = titleBlock("14", "Towel through the bottom ring");
  let y = h.y + 8;
  let body = h.svg;
  body += `<rect x="200" y="${y}" width="80" height="70" fill="${rose}"/>`;
  body += `<circle cx="240" cy="${y + 130}" r="52" fill="none" stroke="${wood}" stroke-width="14"/>`;
  body += `<path d="M160 ${y + 200} h160 v150 h-160 z" fill="#F4EFE6" stroke="#C9A9A4" stroke-width="3"/>`;
  body += `<path d="M200 ${y + 200} v150 M240 ${y + 200} v150 M280 ${y + 200} v150" stroke="${rose}" stroke-width="3"/>`;
  const cap = text(24, y + 380, "One ring. The towel goes through the bottom ring only. The top ring is for the hook.", {
    size: 22,
    width: 432,
    fill: ink,
  });
  body += cap.svg;
  return frame(
    "Towel path",
    "The towel passes through the bottom ring only. The top ring is for the hook.",
    body,
    y + 380 + cap.height + 24,
  );
}

write("towel-v2-01-slip.svg", slip());
write("towel-v2-02-chain.svg", chain());
write("towel-v2-03-insert.svg", insert());
write("towel-v2-04-loops.svg", loops());
write("towel-v2-05-finish.svg", finish());
write("towel-v2-06-turn.svg", turn());
write("towel-v2-07-rows.svg", rows());
write("towel-v2-08-gauge.svg", gauge());
write("towel-v2-09-bands.svg", bands());
write("towel-v2-10-top.svg", topPlace());
write("towel-v2-11-sew.svg", topSew());
write("towel-v2-12-bottom.svg", bottom());
write("towel-v2-13-weave.svg", weave());
write("towel-v2-14-towel.svg", towel());
