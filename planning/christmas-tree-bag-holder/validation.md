# Christmas tree bag holder — count check

Source of the numbers: `scripts/christmas-tree-bag-counts.mjs`.
Result: no arithmetic errors.

| Check | Result |
| --- | --- |
| Trunk chain 24, 8 rounds of 24 | Pass |
| R1–R5 increases 24 → 32 → 40 → 48 → 56 → 64 | Pass. Each `(sc n, inc) × 8` uses `(n+1)×8` and makes `(n+2)×8`. |
| Decreases R12, R18, R24, R30, R36, R42 | Pass. Each `(sc n, dec) × 8` uses `(n+2)×8` and makes `(n+1)×8`. Ends: 56, 48, 40, 32, 24, 16. All through both loops. |
| BLO only R6 / 64, R19 / 48, R31 / 32 | Pass. R18 and R30 are not BLO. |
| Shells 16 + 12 + 8 = 36 | Pass. Each shell uses 4 front loops. |
| Top R43–R45 stays 16, opening open | Written that way |
| Loop chain 22, 21 slip stitches | Pass |
| Star 10 sc, 5 points × 2 center stitches | Pass |
| Bow chain 13, 12 sc, 5 rows | Pass |
| Circumference at 16 sc / 10 cm | 64 sc = 40 cm, 24 sc = 15 cm, 16 sc = 10 cm. Not diameters. |
| Tube height at 18 rounds / 10 cm | 53 rounds ≈ 29 cm before star and loop |

The companion draft’s glance line said the tiers were anchored at rounds 6, 18, and 30. That disagrees with its own stitch table. The published chart uses rounds 6, 19, and 31.

No physical sample has been crocheted, fitted with a bag, or weighed. The page says so. Reading time is the site’s word count divided by 220, about 24 minutes for the published article. It is not labeled 35 minutes.

## Still needs a sample

- Whether a real grocery bag enters 16 stitches and leaves 24 stitches at the maker’s gauge
- Finished height, flat width, and how many bags fit
- Whether the loop holds a loaded tree on a real hook
- Whether five-double-crochet shells lie as shallow scallops in the chosen yarn
