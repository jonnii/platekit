# Measured findings

## On-demand trace packing — December 19, 2026

The retained implementation decodes and caches each path on its first use. All 30 designs using traces got smaller. With Bun 1.3.14, a consumer importing `LicensePlate` and `PLATES` from the built package went from 1,100,244 to 616,382 minified bytes and 426,401 to 291,477 gzip bytes. The npm archive went from 627,300 to 492,361 bytes including fonts.

| Design | Minified ESM bytes before → after | Gzip bytes before → after | Gzip reduction |
| --- | ---: | ---: | ---: |
| NH | 85,649 → 47,824 | 33,693 → 23,810 | 29.3% |
| OH | 89,334 → 40,583 | 31,376 → 19,290 | 38.5% |
| ID | 79,333 → 41,802 | 31,368 → 20,650 | 34.2% |
| SC | 69,366 → 38,879 | 27,236 → 17,775 | 34.7% |
| NY | 61,040 → 33,899 | 25,384 → 18,438 | 27.4% |

All 64 built trace exports reproduced their original strings on first and repeated reads. Of 29 generated modules, 26 regenerated from pinned originals. AR and NH returned different checksums and TN denied the download. Those three used the previous generated paths. No pins changed.

The separate Ohio scenery syntax change removed 20,635 path characters and 268 SVG gzip bytes with unchanged path and node counts. The other 52 canonical SVGs stayed byte-identical. All 53 outlined rasters matched at 340, 460 and 1000 px. All 30 affected designs had identical decoded Chrome screenshots, bounds and reference metrics.

In one local run of 13 fresh Node 24 processes per version, median import times for the minified registry were 12.3 ms originally, 35.0 ms with eager decoding and 11.3 ms with on-demand decoding. Corresponding heap increases after GC were 1.24, 8.79 and 1.99 MB. First server renders of the five designs above together took 3.0 ms originally and 10.9 ms with on-demand decoding. Repeat renders took 1.0 and 1.2 ms. Timings vary with machine load. Measure the consumer's first render as well as transfer size.

## Reversible trace packing trial — December 19, 2026

`bun run size-opportunities --top=all` found 30 smaller standalone bundles among 53 designs on Bun 1.3.14. The remaining 23 had no eligible traces. All 64 path exports in 29 generated modules round-tripped exactly. The table ranks the five largest original bundles by gzip. Figures include the trial decoder and exclude React and fonts. These are experiments, with no production artwork changes.

| Design | Minified ESM bytes before → trial | Gzip bytes before → trial | Gzip reduction |
| --- | ---: | ---: | ---: |
| NH | 85,649 → 47,760 | 33,693 → 23,795 | 29.4% |
| OH | 89,334 → 40,503 | 31,376 → 19,262 | 38.6% |
| ID | 79,333 → 41,738 | 31,368 → 20,628 | 34.2% |
| SC | 69,366 → 38,811 | 27,236 → 17,750 | 34.8% |
| NY | 61,040 → 33,831 | 25,384 → 18,409 | 27.5% |

Every canonical SVG was byte-identical, including path data, nodes and registrations. Outlined rasters matched at 340, 460 and 1000 px. For the five above, reference metrics, browser text bounds and decoded Chrome screenshots matched at the workshop widths. The plate lettering was outlined. Four of the five trace sources regenerated the original modules exactly. NH's CDN returned a different checksum, so the trial used the working paths and left the pin unchanged.

The 30 smaller minified component pairs produced identical React markup for canonical, empty, single-character, long and anonymized samples (150 comparisons). A separate consumer bundling `LicensePlate` and `PLATES` together with all eligible modules packed fell from 1,100,244 to 616,180 minified bytes and 426,437 to 291,502 gzip bytes. Default renders matched for all 51 jurisdictions. This consumer measurement depends on the imports and bundler.

The trial restores path strings once during module evaluation. Benchmark cold startup and retained memory before adopting it broadly, especially for the full registry. Warm server renders omit the decode step.

Separately, removing redundant separators and trailing decimal zeros in Ohio's generated scenery reduced SVG bytes from 227,184 to 206,549 and SVG gzip from 41,491 to 41,223. The same 179 elements and 82 paths remained. Reference metrics and decoded browser and outlined pixels matched. The small gzip gain makes this primarily useful for uncompressed markup.

## September 6, 2026

These measurements describe the working artwork at the time of the first optimization pass. Rerun the audit before choosing new candidates. All sizes below are rendered standalone SVG bytes, not TSX source sizes or production JavaScript bundle sizes.

## Retained changes

| State | Change | SVG bytes before → after | Gzip bytes before → after | SVG elements before → after |
| --- | --- | ---: | ---: | ---: |
| IN | 37 disjoint bridge-board paths become one module-level compound path | 11,359 → 9,451 (−16.8%) | 1,661 → 1,632 | 105 → 69 |
| NH | 30 disjoint granite marks become two module-level paths, one per ink | 6,051 → 4,287 (−29.2%) | 1,279 → 1,263 | 69 → 41 |
| MD | Define each warped Crossland cross once, reuse it in four clipped color regions | 95,821 → 53,744 (−43.9%) | 16,011 → 15,357 | 130 → 134 |

Maryland reduces duplicated geometry and cross generation, while adding definitions and instance elements. Its element count increases slightly; do not describe it as a DOM reduction. The two crosses have different absolute coordinates in the cloth warp, so each has its own geometry. IDs derive from the parent plate's `useId()`. Clips, paint order, fills, and flag fade remain intact.

All three edited components produced exactly identical artwork-only raster pixels at 340, 460, and 1000px. All applicable reference regression gates passed with zero metric changes:

| State | Feature pixel agreement, before and after |
| --- | ---: |
| IN | 71.4995% |
| NH | 76.1428% |
| MD | 74.2865% |

Font-loaded Chromium captures covered canonical/anonymized samples for all three states and long samples for IN/NH, at 340px and 460px. All text bounds were unchanged, with no horizontal overflow. IN and MD had exactly identical decoded screenshots. NH changed 269 pixels across the complete 980×1572 comparison screenshot, with a maximum channel difference of 7/255; visual review found only slight raster edge/antialiasing differences. Reference scores and geometry were unchanged. Do not infer browser pixel equality solely from Sharp/librsvg equality.

The dashboard was refreshed successfully for all 51 states. Typecheck, edited-component lint, whitespace checks, and 86 plate rendering/comparison tests passed. The broader formatting suite had 17 passes and three pre-existing New Jersey failures expecting a removed `registration` ID; those are unrelated to these three components. Temporary evidence for this run was saved under `/tmp/plate-svg-optimize/`; future runs must create their own evidence because temporary files are not durable.

## Experiments not retained

- **Iowa grass:** Combining 110 paths into two by color reduced markup but changed up to 123/255 in individual channels. Differently colored strokes overlap and batching changes the paint order. This is not an exact-preservation optimization.
- **North Carolina sand:** Combining 260 paths into two looked nearly unchanged at display sizes, but changed 0.3592% of artwork pixels at 1000px, with maximum channel difference 17/255. Small-scale agreement alone did not establish exact equivalence.
- **Numeric precision:** A temporary experiment rounded only rendered `d` and `transform` values to two decimals. Gzip sizes fell from 9,460 to 6,391 bytes for North Dakota, 5,798 to 3,310 for Vermont, and 19,864 to 17,975 for Ohio. There were small nonzero raster differences. These candidates were not retained or given full reference/browser validation; they remain leads, not approved recipes. Apply precision changes to the original generators with attention to local scale, rather than copying the exploratory regex into a source optimizer.

## Where complexity lives

- North Dakota expanded to 558 SVG elements, North Carolina to 518, and Georgia to 424. Texture loops and repeated motifs deserve inspection, but opacity and overlapping strokes can prevent exact batching.
- Ohio already batches 700 canopy clusters into five paths and reuses wheat through a symbol. Its large SVG (about 148 KB uncompressed) primarily needs path-data and generated-precision analysis, not indiscriminate element merging.
- Maine had only 12 paths but roughly 65,000 characters of path data. Simplifying its contours is a separate, approximate artwork task; check bird silhouette, feather boundaries, pine needles, and negative spaces against the reference.
- Repeated Pine components (for example Idaho's treeline) duplicate geometry. Symbols can reduce markup, but do not eliminate the cost of painting instances; unioning the silhouette can change antialiasing or overlaps.

No runtime benchmark was performed. Report measured markup/geometry reductions separately from potential render-time benefits.

## New York lossless path encoding — October 2026

New York's trace configuration opts into `compactPathSyntax` in
`tools/artwork/path-compaction.ts`. It removes redundant separators and decimal
suffixes without changing the commands or numeric values. The glyph generator
uses `compactIntegerPath` for Antonio 600, shared by New York and Wyoming. It
rewrites explicit absolute integer M/L/Q/C/Z commands as exact relative commands,
using horizontal/vertical lines where equivalent. Unsupported formats and unsafe
integer arithmetic leave the input unchanged. There is no coordinate rounding,
curve simplification, character removal or runtime decoding.

These are standalone minified production ESM sizes, including helpers and
excluding React and font files; gzip uses level 9. The baseline already includes
the earlier removal of the unused shared fallback alphabet.

| Component | JavaScript bytes before → after | Gzip bytes before → after | Gzip reduction |
| --- | ---: | ---: | ---: |
| NY | 77,389 → 69,222 | 27,527 → 25,018 | 9.11% |
| WY | 34,740 → 30,529 | 14,959 → 13,254 | 11.40% |

Canonical rendered SVG bytes fell from 75,424 to 70,828 for NY, and 14,953 to
14,440 for WY. Element counts stayed at 145 and 36 respectively. These byte
reductions are separate from the JavaScript bundle measurements above.

Verification:

- Exact artwork raster equality for NY/WY at 340, 460 and 1000px.
- Exact decoded Chromium screenshot equality for both states, covering reference
  pairs and canonical, anonymized and long registrations at 340px and 460px.
  Lettering is outlined; the UI's Geist font was loaded. Unused CSS font faces
  were unloaded and are not needed for these plate glyphs.
- All 69 Antonio glyphs retained their advance widths and produced identical
  filled/stroked pixels at 340px and 1000px (138 comparisons). Other alphabets
  remained byte-identical.
- NY/WY reference regression gates passed with unchanged metrics. Original
  reference pixels and scoring settings were held fixed.
- The actual font and NY trace generators reproduced the committed candidate
  files byte-for-byte from checksum-pinned sources. Wordmarks stayed unchanged.
- Repository tests/typechecks, public-site and workshop builds, and package
  boundary/font-license checks passed. Fourteen compaction tests cover decimal
  precision, subpaths, curves, implicit commands, unsafe arithmetic, unsupported
  syntax and filled/stroked raster equality.

Local evidence is in `.platekit-dev/ny-merge/`; it is ignored and not a durable
source of baselines. Regenerate evidence for future changes. Separate Arkansas
work occurred concurrently and is not included in this optimization's claims.
