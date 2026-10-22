/** Single source for the Christmas tree garlic holder counts. */

export const GARLIC = {
  foundation: 36,
  meshRepeats: 12,
  chainsPerRepeat: 3,
  meshRoundsWritten: 15,
  rimSc: 36,
  rimRoundsAfterConversion: 2,
  scallopStitches: 6,
  tiers: [
    { name: "upper", chain: 25, stitches: 24, scallops: 4 },
    { name: "middle", chain: 31, stitches: 30, scallops: 5 },
    { name: "lower", chain: 37, stitches: 36, scallops: 6 },
  ],
  optionalTop: { chain: 19, stitches: 18, scallops: 3 },
  wider: { chain: 42, repeats: 14, rim: 42 },
  narrower: { chain: 30, repeats: 10, rim: 30 },
  drawcordChain: 65,
  drawcordSlst: 64,
  loopChain: 46,
  loopSlst: 45,
  loopGapStitches: 6,
  starCenter: 10,
  starPoints: 5,
  berrySc: 6,
};

export function validateGarlic() {
  const errors = [];
  const g = GARLIC;
  if (g.foundation !== g.meshRepeats * g.chainsPerRepeat) {
    errors.push("foundation chain is not 12 repeats of 3");
  }
  const rim = g.meshRepeats + g.meshRepeats * 2;
  if (rim !== g.rimSc) errors.push(`rim is ${rim}, expected ${g.rimSc}`);
  for (const tier of g.tiers) {
    if (tier.chain !== tier.stitches + 1) errors.push(`${tier.name} chain`);
    if (tier.stitches % g.scallopStitches !== 0) errors.push(`${tier.name} leftover`);
    if (tier.stitches / g.scallopStitches !== tier.scallops) errors.push(`${tier.name} count`);
  }
  if (g.optionalTop.stitches / g.scallopStitches !== g.optionalTop.scallops) {
    errors.push("optional tier");
  }
  if (g.wider.chain !== g.wider.repeats * 3 || g.wider.rim !== g.wider.repeats * 3) {
    errors.push("wider size");
  }
  if (g.narrower.chain !== g.narrower.repeats * 3 || g.narrower.rim !== g.narrower.repeats * 3) {
    errors.push("narrower size");
  }
  if (g.drawcordSlst !== g.drawcordChain - 1) errors.push("drawcord");
  if (g.loopSlst !== g.loopChain - 1) errors.push("loop");
  if (g.starCenter !== g.starPoints * 2) errors.push("star");
  return errors;
}
