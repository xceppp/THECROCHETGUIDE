/**
 * One source of counts for the Christmas-tree bag holder.
 * Diagram labels and the validation report both import this object.
 */
export const TREE = {
  gaugeSts: 16,
  gaugeRounds: 18,
  gaugeCm: 10,
  trunk: { chain: 24, rounds: 8, count: 24 },
  increases: [
    { round: 1, sc: 2, from: 24, to: 32 },
    { round: 2, sc: 3, from: 32, to: 40 },
    { round: 3, sc: 4, from: 40, to: 48 },
    { round: 4, sc: 5, from: 48, to: 56 },
    { round: 5, sc: 6, from: 56, to: 64 },
  ],
  blo: [
    { round: 6, count: 64, shells: 16 },
    { round: 19, count: 48, shells: 12 },
    { round: 31, count: 32, shells: 8 },
  ],
  bothLoopDecreases: [18, 30],
  decreases: [
    { round: 12, sc: 6, from: 64, to: 56, loops: "both" },
    { round: 18, sc: 5, from: 56, to: 48, loops: "both" },
    { round: 24, sc: 4, from: 48, to: 40, loops: "both" },
    { round: 30, sc: 3, from: 40, to: 32, loops: "both" },
    { round: 36, sc: 2, from: 32, to: 24, loops: "both" },
    { round: 42, sc: 1, from: 24, to: 16, loops: "both" },
  ],
  top: { fromRound: 43, toRound: 45, count: 16 },
  finalRound: 45,
  bodyRounds: 45,
  loop: { chain: 22, slipStitches: 21 },
  star: { center: 10, points: 5, stitchesPerPoint: 2 },
  bow: { chain: 13, stitches: 12, rows: 5 },
};

export function circumferenceCm(stitches) {
  return (stitches / TREE.gaugeSts) * TREE.gaugeCm;
}

export function validateTree(tree = TREE) {
  const errors = [];
  for (const row of tree.increases) {
    const used = (row.sc + 1) * 8;
    const made = (row.sc + 2) * 8;
    if (used !== row.from) errors.push(`R${row.round} increase uses ${used}, expected ${row.from}`);
    if (made !== row.to) errors.push(`R${row.round} increase makes ${made}, expected ${row.to}`);
  }
  for (const row of tree.decreases) {
    const used = (row.sc + 2) * 8;
    const made = (row.sc + 1) * 8;
    if (used !== row.from) errors.push(`R${row.round} decrease uses ${used}, expected ${row.from}`);
    if (made !== row.to) errors.push(`R${row.round} decrease makes ${made}, expected ${row.to}`);
    if (row.loops !== "both") errors.push(`R${row.round} must be both loops`);
  }
  const bloRounds = tree.blo.map((row) => row.round);
  for (const round of tree.bothLoopDecreases) {
    if (bloRounds.includes(round)) errors.push(`R${round} cannot be BLO`);
  }
  if (bloRounds.join() !== "6,19,31") errors.push("BLO rounds must be 6, 19, 31");
  let shells = 0;
  for (const row of tree.blo) {
    if (row.count / 4 !== row.shells) errors.push(`R${row.round} shells`);
    shells += row.shells;
  }
  if (shells !== 36) errors.push(`shells ${shells}`);
  if (tree.star.points * tree.star.stitchesPerPoint !== tree.star.center) {
    errors.push("star points do not use the 10-stitch center");
  }
  if (tree.loop.slipStitches !== tree.loop.chain - 1) errors.push("loop slip stitches");
  if (tree.bow.chain !== tree.bow.stitches + 1) errors.push("bow chain");
  if (tree.trunk.chain !== tree.trunk.count) errors.push("trunk chain");
  return errors;
}
