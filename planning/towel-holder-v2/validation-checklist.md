# Validation checklist — towel holder V2

Nothing here is signed off. The live URL still serves the folded-over-handle pattern.

## Construction

- [ ] A swatch is measured: stitches and rows per 10 cm, hook written down
- [ ] Strap width is taken from the approved reference or from a sample, not from the photo by eye
- [ ] Strap length between the rings is measured the same way
- [ ] The 40% note is applied only if the Canva long-strap prototype can be measured. It is not a row formula.
- [ ] Foundation chain and stitches per row are filled in from that swatch
- [ ] Top and bottom attachment allowances are filled in after a fold on the real rings
- [ ] Method A (sewn fold) is crocheted and compared with the reference
- [ ] Method B is tried only if Method A cannot match the reference
- [ ] The seam does not pass through the wood
- [ ] The top ring still has bare wood for the hook
- [ ] The bottom ring still has an open lower half
- [ ] The rings cannot be pulled out of the folds by hand
- [ ] A towel passes through the bottom ring only
- [ ] A dry towel and a damp towel are hung and watched
- [ ] The holder is hung on a cool hook, not on a hot oven bar
- [ ] Any failed count is corrected in `pattern-spec.md` before the article is swapped

## Claims that stay off the page until the boxes above are checked

- [ ] No exact row count in the public article
- [ ] No “no-slip” performance claim
- [ ] No weight rating
- [ ] No 45 g yarn figure for this shorter holder
- [ ] No statement that a sample was made
- [ ] HowTo structured data stays off (`howTo: false`) until the steps match a finished sample
- [ ] Open Graph image stays the current one until an approved hero exists
- [ ] Meta description stays the honest draft line until illustrations and counts exist. The later target is: “Learn the techniques behind a compact cotton crochet kitchen towel holder with two wooden rings, detailed stitch guidance, and step-by-step assembly illustrations.”

## Rights

- [ ] Canva exports are original or licensed for the site
- [ ] The creative-target image is not published as a photograph of a made holder
- [ ] No third-party pattern text is copied in

## Publish swap

- [ ] Replace the body of `src/content/posts/crochet-no-slip-kitchen-towel-holder.md`
- [ ] Do not publish `src/content/drafts/` as its own URL
- [ ] Set `updatedDate` from the real edit
- [ ] Leave `pubDate` as the original public date of this URL
- [ ] Add `premiumPdf` only if the printable should show, and only with a real Etsy URL
- [ ] Do not leave both the markdown PDF section and `PremiumPdfCta` on the page
