/** Diagrams for crochet-no-slip-kitchen-towel-holder. Counts match the article. */
import { frame, text } from "./lib.mjs";

const W = 480;
const C = {
  paper: "#fdfaf6",
  deep: "#f6efe6",
  ink: "#2f2a26",
  soft: "#6d635a",
  faint: "#9a9088",
  terra: "#b0604a",
  terraDeep: "#8f4a37",
  sage: "#7d8b72",
  rule: "#e6ddd1",
  wood: "#d9b98a",
  steel: "#c5c8cc",
  rose: "#c07a8a",
  roseDeep: "#9e5565",
  cream: "#f7f1e8",
};

function card(x, y, w, h) {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${C.deep}" stroke="${C.rule}" stroke-width="2"/>`;
}

const anatomy = (() => {
  const parts = [];
  parts.push(`<rect x="40" y="70" width="400" height="28" rx="14" fill="${C.steel}"/>`);
  parts.push(text(240, 92, "Oven handle", { size: 20, anchor: "middle", fill: C.ink, width: 200 }).svg);
  parts.push(`<path d="M190 98 C170 130 155 150 155 190 L155 250 L210 250 L210 190 C210 160 200 140 210 110" fill="${C.rose}" stroke="${C.roseDeep}" stroke-width="2"/>`);
  parts.push(`<path d="M270 98 C290 130 325 150 325 190 L325 250 L270 250 L270 190 C270 160 280 140 270 110" fill="${C.roseDeep}" stroke="${C.roseDeep}" stroke-width="2"/>`);
  parts.push(text(36, 180, "Fold zone hugs the bar", { size: 20, width: 140 }).svg);
  parts.push(`<circle cx="200" cy="310" r="42" fill="none" stroke="${C.wood}" stroke-width="14"/>`);
  parts.push(`<circle cx="268" cy="310" r="42" fill="none" stroke="${C.wood}" stroke-width="14"/>`);
  parts.push(`<rect x="168" y="248" width="132" height="22" rx="4" fill="${C.rose}"/>`);
  parts.push(text(36, 340, "Two rings, yarn wrap on top", { size: 20, width: 200 }).svg);
  parts.push(`<path d="M214 352 C214 400 250 400 250 352" fill="none" stroke="${C.faint}" stroke-width="8"/>`);
  parts.push(text(280, 400, "Towel through both rings", { size: 20, width: 180 }).svg);
  parts.push(text(24, 460, "Grip comes from cotton, the ridged fold, and the double ring.", { size: 20, width: 430 }).svg);
  return frame(
    "Anatomy of a no-slip crochet towel holder",
    "A folded cotton strap over a handle, two wooden rings, and a yarn wrap.",
    parts.join("\n"),
    500,
  );
})();

const slip = (() => {
  const parts = [];
  const rows = [
    ["Slides sideways", "Dense cotton and a tight gauge"],
    ["Slides off the bar", "Ridged fold sized to the bar"],
    ["Towel falls out", "Two rings plus a tight wrap"],
  ];
  rows.forEach((row, i) => {
    const y = 24 + i * 130;
    parts.push(card(20, y, 440, 116));
    parts.push(text(36, y + 40, row[0], { size: 22, weight: "bold", width: 400 }).svg);
    parts.push(text(36, y + 78, row[1], { size: 20, fill: C.soft, width: 400 }).svg);
  });
  return frame(
    "Three ways a towel holder fails",
    "Sideways slide, falling off the bar, and the towel leaving the rings, each with the fix used in this pattern.",
    parts.join("\n"),
    430,
  );
})();

const measure = (() => {
  const parts = [];
  parts.push(`<circle cx="120" cy="120" r="36" fill="${C.steel}"/>`);
  parts.push(`<path d="M84 120 C84 70 156 70 156 120" fill="none" stroke="${C.rose}" stroke-width="8"/>`);
  parts.push(text(70, 190, "Round bar. A is the curve over the top.", { size: 20, width: 200 }).svg);
  parts.push(`<rect x="300" y="96" width="110" height="36" rx="8" fill="${C.steel}"/>`);
  parts.push(`<path d="M300 114 H410" fill="none" stroke="${C.rose}" stroke-width="8"/>`);
  parts.push(text(280, 190, "Flat bar. A is over the top face.", { size: 20, width: 180 }).svg);
  parts.push(text(24, 250, "Fold rows = (A + 1 cm ease) divided by your row height. Round to an even number.", { size: 20, width: 430 }).svg);
  parts.push(text(24, 330, "Chart default: 4.5 cm wrap uses 6 rows at about 0.85 cm per row.", { size: 20, width: 430 }).svg);
  return frame(
    "How to measure a handle for the fold zone",
    "Wrap length A is the path over the top of the bar, not the bar thickness alone.",
    parts.join("\n"),
    390,
  );
})();

const zones = (() => {
  const parts = [];
  const bands = [
    [24, "Rows 18 to 28", "Body B, both loops", C.rose],
    [150, "Rows 12 to 17", "Fold zone, back loop only", C.roseDeep],
    [276, "Rows 1 to 11", "Body A, both loops", C.rose],
  ];
  bands.forEach(([y, title, sub, fill]) => {
    parts.push(`<rect x="24" y="${y}" width="432" height="110" rx="8" fill="${fill}"/>`);
    parts.push(text(40, y + 48, title, { size: 22, weight: "bold", fill: C.paper, width: 400 }).svg);
    parts.push(text(40, y + 84, sub, { size: 20, fill: C.paper, width: 400 }).svg);
  });
  parts.push(text(24, 420, "Chart reads bottom to top. 12 half double crochet every row. Chain 1 does not count.", { size: 20, width: 430 }).svg);
  return frame(
    "Towel holder strip, 12 stitches by 28 rows",
    "Eleven rows, six back-loop fold rows, then eleven rows. The fold sits between rows 14 and 15.",
    parts.join("\n"),
    480,
  );
})();

const fold = (() => {
  const parts = [];
  parts.push(`<circle cx="240" cy="90" r="36" fill="${C.steel}"/>`);
  parts.push(`<path d="M200 90 C190 150 170 170 170 210 L170 300 L210 300 L210 200 C210 160 220 140 230 110" fill="${C.rose}" stroke="${C.roseDeep}" stroke-width="2"/>`);
  parts.push(`<path d="M280 90 C290 150 310 170 310 210 L310 300 L270 300 L270 200 C270 160 260 140 250 110" fill="${C.roseDeep}"/>`);
  parts.push(text(24, 350, "Right side out. Ends meet at the bottom. Leave about 1 cm of ease so the strap hugs the bar.", { size: 20, width: 430 }).svg);
  parts.push(text(24, 420, "Front is Body A. Back is Body B. Ridges sit on the bar.", { size: 20, width: 430 }).svg);
  return frame(
    "Side view of the strip folded over the bar",
    "The fold zone wraps the handle. The two ends hang to the same length.",
    parts.join("\n"),
    480,
  );
})();

const rings = (() => {
  const parts = [];
  parts.push(`<rect x="150" y="30" width="180" height="70" rx="8" fill="${C.rose}"/>`);
  parts.push(text(240, 72, "Front layer", { size: 20, anchor: "middle", fill: C.paper, width: 160 }).svg);
  parts.push(`<circle cx="200" cy="170" r="36" fill="none" stroke="${C.wood}" stroke-width="12"/>`);
  parts.push(`<circle cx="270" cy="170" r="36" fill="none" stroke="${C.wood}" stroke-width="12"/>`);
  parts.push(text(24, 230, "Ring tops overlap the strap by 1.5 to 2 cm.", { size: 20, width: 430 }).svg);
  parts.push(`<rect x="150" y="270" width="180" height="70" rx="8" fill="${C.roseDeep}"/>`);
  parts.push(text(240, 312, "Back layer", { size: 20, anchor: "middle", fill: C.paper, width: 160 }).svg);
  parts.push(text(24, 380, "Tack the bottom corners only. Do not sew through the rings.", { size: 20, width: 430 }).svg);
  return frame(
    "Ring sandwich for the towel holder",
    "Two wooden rings sit between the front and back layers, tops tucked under the strap edge.",
    parts.join("\n"),
    440,
  );
})();

const wrap = (() => {
  const parts = [];
  const labels = ["1 Anchor the tail", "2 Wrap through the hole", "3 About 14 to 18 wraps", "4 Hide the end under the wraps"];
  labels.forEach((label, i) => {
    const y = 20 + i * 100;
    parts.push(card(20, y, 440, 88));
    parts.push(`<circle cx="70" cy="${y + 44}" r="22" fill="none" stroke="${C.wood}" stroke-width="8"/>`);
    parts.push(`<rect x="48" y="${y + 18}" width="44" height="10" fill="${C.rose}"/>`);
    parts.push(text(110, y + 54, label, { size: 22, weight: "bold", width: 320 }).svg);
  });
  return frame(
    "Four stages of wrapping the rings",
    "Anchor, wrap through the center, build a band about 2 cm wide, then bury the tail.",
    parts.join("\n"),
    430,
  );
})();

export default {
  "towel-holder-anatomy.svg": anatomy,
  "towel-holder-slip.svg": slip,
  "towel-holder-measure.svg": measure,
  "towel-holder-zones.svg": zones,
  "towel-holder-fold.svg": fold,
  "towel-holder-rings.svg": rings,
  "towel-holder-wrap.svg": wrap,
};
