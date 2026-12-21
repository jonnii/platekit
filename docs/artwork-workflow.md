# Plate improvement workflow

From the repository root, run `mise run dev:workshop`, then open http://localhost:3002/compare. The gallery is at `/`. The workshop includes priorities, original and registration-free views, 340px/460px pairs, close-ups, canonical/anonymized/custom registrations, a contact sheet, and a font probe. `PORT` changes the local port. Pass `--url=http://localhost:PORT` to browser capture when needed.

For multiple new designs, see [batch import and resumable browser review](variant-batches.md).

### Compare a design

Select **Design** in the workshop gallery or on the [New York comparison](http://localhost:3002/compare?state=NY). The CLI, reference manifest, comparison cache and experiments use a separate artwork key for each design. Defaults use the state code. Alternatives append the uppercase [variant ID](../README.md#plate-designs), as in `CA-LEGACY-1960S` and `MT-1991`.

| Design | Artwork key |
| --- | --- |
| Excelsior | `NY` |
| Empire Gold | `NY-EMPIRE-GOLD` |
| Empire Blue and White | `NY-EMPIRE-BLUE-AND-WHITE` |

```sh
bun run review-plates --states=NY,NY-EMPIRE-GOLD,NY-EMPIRE-BLUE-AND-WHITE
bun run plate-evidence --state=NY-EMPIRE-GOLD --output-dir="$(mktemp -d)/gold"
```

Use `state="NY"` and the optional `variant` prop in React. Both Empire designs use original reference crops without reconstructed display copies. The Gold lettering trace uses the full, checksum-pinned scan.

## Check the measurement before choosing artwork

Refresh the artwork table and the separate browser checks with the workshop running.

```sh
bun run compare-plates
bun run review-plates:resume --jobs=3
# After changing one plate
bun run review-plates --states=CA
```

Filter the workshop by issued plates and agency samples, retail references or live lettering. **Match reference registration** puts the original serial on the component at both widths. Each entry in `tools/artwork/references.ts` supplies that transcription to the workshop, font probes and new experiments. Decorative separators belong to the design. Check their placement visually. Use `--plate` with `experiment start` for a different sample.

**Browser checks** shows the active fonts Chrome reported for live SVG text, plus separate readings for 340 and 460 pixels. The tool renders the actual component at each width, downsamples the verified original to that width, then resizes both to the engine's 1000 × 500 coordinates. It compares edge placement in the fixed lettering and serial windows and color agreement in the outer 35 units. These measurements include neighboring scenery and photo lighting. The lettering and registration readings contribute to the workshop rank without alignment correction. Rim color remains diagnostic. A dash can mean an unavailable measurement, a stale capture or too few edges. Review the screenshots before selecting a change. The rim reading alone cannot establish embossing quality.

Captures and JSON live in `.plate-comparisons/browser/`. A custom `--output-dir` keeps a run separate from the dashboard. Re-run after changing Chrome, local fonts or operating systems. The cache checks the source, reference, review code and stylesheet, but cannot detect every environment change.

When a photo replaces a retail sample, record its file page, author, license, source and crop checksums, dimensions and `replaces` URL in `references/original-references.json`. Check the serial, masks, mounting holes and decals on the new crop. Keep historical cleanups under their original source geometry. The cleanup audit skips archived pairs, and the workshop disables the hide option until a matching display aid exists. Start a fresh baseline on the replacement source. Scores across that switch cannot establish an artwork improvement.

For depth trials on reflective white plates, `src/internal/PlateFinish.tsx` provides opt-in SVG definitions for the sheet and raised ink. Scope both IDs with `useId()`. Apply the filter only to raised details. Inspect counters and joins at both widths, including narrow characters and masked registrations. Use `fixedPitch` on a registration run only when the source shows even die spacing.

## Iterate on a plate

Keep the workshop running. Start a session from the accepted working tree, including any uncommitted artwork. Capture one change at a time.

```sh
bun run experiment start GA
# Edit the component, then record a named candidate.
bun run experiment try GA --name=motto-spacing
bun run experiment compare GA
# After visual review and regression checks
bun run experiment accept GA motto-spacing
```

The CLI uses `plate-evidence` for each capture. After verifying the reference, it runs comparison, SVG audit and browser capture in parallel and checks the inputs again before publishing the snapshot. Add `--url=http://127.0.0.1:3016` to captures when using another port. Set `--plate=ANYTEXT` at start to match a source registration. Georgia and a few other states have source-specific defaults. Other states use their canonical sample. The preview serial stays fixed for the session and never changes scoring. Use `--no-browser` only for provisional measurements. Acceptance requires a browser baseline and a browser candidate.

Open [Experiments](http://localhost:3002/experiments?state=GA) and reload trials after a capture. Compare the original scoring crop, baseline and selected trial at 340, 460 and 1000 px. Wipe and overlay support either the baseline or the original. Zoom and drag to inspect the same area in every panel. The registration toggle uses saved browser captures. Check the full browser capture, text bounds and font status for actual lettering at display sizes. Heatmap red marks uncalibrated pixel mismatches against the original after alignment. The scoring mask shows detail in cyan, smooth areas in gray and excluded areas in charcoal. Both use scoring coordinates.

Each `start` creates a new session in `.platekit-dev/experiments/STATE/TIMESTAMP`. Commands default to the latest complete baseline. Pass `--session=TIMESTAMP` to revisit another session. Names are unique per session. Failed regression checks return a nonzero status and remain inspectable. Incomplete or incomparable captures retain their files but stay out of the table. Start a new session if the scoring setup changes.

`accept` rechecks compatibility and regression gates. It can restore the single plate component when the current version has a snapshot in this session and the restored file matches the saved fingerprint with current dependencies. Record unsaved work first. For changes to shared helpers, restore those deliberately and recapture. Acceptance records the selected trial locally and leaves Git alone. Start another session to use that choice as the next baseline. Bundle gzip measures standalone component bytes. Render time is a local median of seven warm server renders and may vary with machine load.

### Interpret the diagnostics

The [December 2026 visual review](history/2026-12-20-plate-review.md) records the main visible difference for each of 305 designs and compares the two rankings.

**Artwork match** is a workshop estimate for choosing what to inspect. Priorities run from lowest to highest match. Expand a score for the breakdown. The formula uses 40% artwork shape agreement, 30% feature pixel agreement, 15% lettering and 15% registration. Shape compares edges, so a similar color field with missing illustrations can lose points. The last two terms average the browser shape readings at 340 and 460 px using the reference serial. Optional overlays stay off. Outlined lettering can also contribute to the artwork measurements.

Each browser term requires a reading at both widths. When a term is unavailable, the page labels the result as partial or artwork only and rescales the available weights to 100%. Refresh browser checks and reload before comparing designs. A blank reference serial can leave registration unavailable even after refresh. Designs with insufficient artwork detail outside the frame remain unranked. The workshop score does not change saved pixel measurements, experiment comparisons or regression gates.

Use **Check high pixel scores** to find designs with at least 80% pixel agreement and either less than 40% shape agreement or less than 30% coverage. Compare the illustration and lettering at both display sizes. A warning can reflect a low-contrast reference, a simple design or a scoring mask that hides the illustration. The percentages are review heuristics. They do not measure the probability that a design is accurate.

Expand **Review first** to check source provenance, alignment, score before alignment, coverage warnings and excluded live text. Reference warnings are prompts to inspect the crop, lighting and anchor placement. A near-limit shift, high anchor error, unusually dark or tinted white patches, limited coverage, or a large alignment or shape/color gap can affect priority. Check the original crop before adjusting artwork. Prefer agency masters for fine contours, then documented scans or photos of the same issue. Verify retail samples against an issued design. Keep observations from alternate sources separate from the pinned scoring crop. Reconstructed display copies never enter scoring.

Georgia has six additional diagnostic areas. Each rectangular area inherits the scoring exclusions and may include neighboring shapes. These measurements add no ranking weights or new regression gates.

```sh
bun run experiment sweep GA --target=motto
bun run experiment sweep GA --target=name
```

The Georgia pilot searches 35 motto or 26 name variations of position and width. Up to four workers each prepare the verified original once and evaluate a share of the variations. All variations use the same settings and regression gates as the current component. Ties preserve the original search order. The printed directory contains `results.json` and up to three `pick-N` directories with PNG previews and proposed component files. Each shortlisted choice improves local pixel agreement over the current version and passes baseline gates. Review spacing and shape as well as global metrics. Apply only the chosen edits to the working component and capture a named trial. Sweeps leave working artwork unchanged.

### Preview layered traces

For a configured source, run `bun run trace-artwork --states=NY --output-dir=NEW_DIR`. Supply one `--image=PATH` per source in config order for local files. Local and downloaded bytes must match the pinned checksums. Each trace has a separate ink predicate, box and optional `previewFill`. The output contains a layered SVG and proposed TypeScript paths. Compare multiple fresh directories using `--tolerance=0.3` to explore curve simplification. Default tolerance is 0.2 source pixels. Check small counters and silhouettes before changing the per-layer `tolerance`. Omitting `--output-dir` regenerates production traces using the saved configuration.

## Compare a change with explicit directories

Use a fresh directory for each run. Start the workshop in another terminal, then collect the accepted working version before editing. Substitute the requested jurisdiction and actual workshop port.

```sh
run_dir=$(mktemp -d /tmp/platekit.XXXXXX)
bun run plate-evidence --state=GA --output-dir="$run_dir/before"
# After editing, compare against that snapshot.
bun run plate-evidence --state=GA --output-dir="$run_dir/after" --baseline="$run_dir/before"
mise run check
git diff --check
bun run compare-plates
```

`plate-evidence` saves the component and its local imports, relevant configuration, verified crop, report, masks, diff images, SVG and bundle metrics, screenshots, bounds and font status. It refuses to reuse an existing output directory. For a nondefault workshop port, pass the same `--url=http://127.0.0.1:3003` to both commands. Use `--no-browser` for an intermediate measurement and disclose the missing browser evidence. For exact optimizations add `--require-identical` to the candidate command. This additionally checks the outlined SVG at all audit widths and decoded browser screenshots when captured. A passing reference gate alone allows small differences.

Inspect the raw render, scoring mask, largest diff regions, weakest columns and actual workshop samples. Compare feature pixel, shape and color agreement alongside coverage, structural similarity, scenic SSIM and edge F1. Report visible differences at the target sizes. For changes affecting publication, also run `mise run build` and `bun run check:package`.

For individual measurements, the underlying commands accept separate output directories. Keep the same reference for both versions.

```sh
run_dir=$(mktemp -d /tmp/platekit.XXXXXX)
bun run prepare-plate-reference --state=GA --output-dir="$run_dir"
bun run compare-plate --state=GA --reference="$run_dir/ga-plate-reference.jpg" --output-dir="$run_dir/before"
# After editing
bun run compare-plate --state=GA --reference="$run_dir/ga-plate-reference.jpg" --output-dir="$run_dir/after"
bun run compare-plate:check --baseline="$run_dir/before/ga-plate-report.json" --candidate="$run_dir/after/ga-plate-report.json"
```

The individual prepare and compare commands still default to shared filenames under `/tmp` and can overwrite files. The dashboard reuses a pool of Bun processes for changed plates. Each worker reads a verified original crop directly and returns scores in memory. New profiles without a preserved crop still use the reference preparation command in a private temporary directory. `compare-plates` refreshes all designs across 96 jurisdictions, publishing progress to `.plate-comparisons/latest.json`. The workshop refresh button runs the same batch. Use `bun run review-plates:resume` with the workshop running to refresh browser measurements after artwork changes. Check each relevant row and compare it with the fresh direct report. A successful batch can contain failed rows. Only fresh ready rows with numeric scores participate in the ranking. Frame-only coverage can leave a ready state unranked.

The dashboard fingerprint includes transitive local artwork inputs. The regression comparison key tracks the original reference pixels, sample registration, masks, scoring code and settings. Keep crop, thresholds, calibration, alignment options and exclusions fixed. If the setup was wrong, remeasure both versions after correction. If changing the type of lettering changes coverage, report the new baseline separately and compare matched close-ups. Avoid a numeric improvement claim across different keys.

### Run faster experiments

Add `--scores-only` to `compare-plate` for intermediate trials. It writes the same settings, alignment, calibration and metrics to the JSON report and skips PNGs and diff blobs. The regression checker accepts either mode. Use fresh directories and run the full evidence command for the final candidate. Regenerate old baselines when scoring code changes.

```sh
bun run compare-plate --state=NY --reference=references/originals/ny.jpg --output-dir="$(mktemp -d)" --scores-only
bun run benchmark-plates --states=NY,ME --runs=5
```

The benchmark checks metric equality and reports median in-process times for full image output, scores alone, scoring with a reused reference, and dashboard scoring. The dashboard skips regional diagnostics used only by full reports. The benchmark checks the underlying artwork measurements against the full report. It does not compute the combined workshop score. It excludes CLI startup, Chrome and the dashboard cache. Use the same machine and inputs when comparing timings.

For a series of drawings in one Bun process, call `prepareComparison(state, referencePath)` from `tools/artwork/comparison/compare.tsx` once. The returned async function accepts an optional `render(plateText)` callback for each candidate and an optional `imageDirectory` for diagnostics. It returns the report in memory. It pins the decoded crop and reuses masks, reference edges and feature pixel ranges while lettering coverage stays fixed. A regional mismatch count can be reused only when the threshold and every scored pixel in that region match. Requested diff images are always generated. Prepare again after a reference or profile change. The reused-reference benchmark repeats the same drawing, so time a sweep to measure the cost of changing artwork.

Reference preparation uses checksummed original crops from this repository when their provenance matches current metadata. `--src=/path/to/full-source.jpg` crops a supplied full image; `--fetch` explicitly downloads the recorded source URL (or reads the preserved local raster for Oregon’s extracted PDF artwork). Both validate the original dimensions and crop. Changing a reference requires updating its provenance and regenerating both before and after reports. Reconstructed cleaned images are never valid scoring inputs.

Mounting holes and registration sticker areas are hidden by default. The workshop
and public playground have independent controls for these optional features.
Mounting holes use a shared overlay, separate from each state's artwork SVG.
`tools/artwork/optional-features.ts` records the original-photo regions excluded
from artwork scoring, alignment, and calibration. Changing these exclusions
invalidates previous comparison reports; regenerate both sides of a regression.

Cleaned display references have two recorded cleanup types. Older copies omit
optional hardware and sticker areas; see [their provenance and prompts](history/reference-material/optional-feature-cleanup.md).
The October 2026 replacements remove only the large registration and retain
source hardware and decals; their sources, prompts and checksums are recorded in
`references/cleaned-references.json`. Both are reconstructed display aids, never
scoring inputs.

### Reviewing reference cleanups

The workshop opens on the original crop or a verified higher-resolution master.
Use **Hide registration** to compare the blank artwork. Check any apparent
difference against the original before editing the SVG. A reconstruction can
change details outside the characters, including in areas excluded from scoring.

Run `bun run audit-cleanups` to check both sets of checksums and locate suspicious
changes. Add `--json` for every region in 1000 × 500 coordinates. The audit
looks for connected groups of at least eight dark pixels against a light
neighborhood in the other image, allowing three pixels of edge movement.
It excludes hardware and ignores lost dark ink in central registration masks.
It still flags new ink between digits, so removing light letters on a dark
plate can trigger a review. Subtle color changes and details hidden by a
registration require visual inspection.

The initial review of all 51 pairs flagged 12. VT, MT, NM, OK, TN and WY
included light registration strokes, MA, IA and WV had registration ink
outside the estimated masks, and OH had a one-pixel border difference.
Two reconstructions changed visible artwork. NY extended the spire from
about y=389 to y=364. SC moved the slogan and state name. Both files stay
in the audit with a `rejected` reason in `references/cleaned-references.json`.
The workshop covers the characters on the original white fields using
`serialMasks` in normalized crop coordinates. The NY view uses the unchanged
DMV master pinned by `tools/artwork/traces/ny.ts`. Scoring still uses the
preserved 642 × 324 crop.

## Browser and complexity checks

### Find size savings

Run `bun run size-opportunities` for the five largest standalone components by gzipped JavaScript size. Use `--by=svg` to rank by gzipped SVG size. Both rankings test the same JavaScript optimization. Set `--top=10`, `--top=all` or supply a list of designs with `--states=NH,OH,ID,SC,NY`. An explicit list includes every requested design unless limited by `--top`.

```sh
run_dir=$(mktemp -d /tmp/platekit-size.XXXXXX)
bun run size-opportunities --top=all --from-unpacked --output-dir="$run_dir/report"
```

The command copies the working artwork into a temporary directory and runs the shared audit before and after packing generated traces. The default baseline uses the current components and marks existing optimizations as **already packed**. Use `--from-unpacked` to reconstruct plain paths in the copy before ranking. This measures existing savings against equivalent plain path accessors, so results can differ from historical builds. The command checks complete sample SVG markup and outlined pixels at 340, 460 and 1000 px. A design with no eligible traces can still have other opportunities.

Use a fresh output directory to keep `opportunities.json`, `before/` and `after/` audits and the experimental modules under `trial/src/internal/traces/`. Without this option the command discards the snapshots. The trial measures each bundle including its decoder. Shared helpers count in each row. Measure first-use costs separately from warm rendering. The trial uses checked-in or locally edited paths and runs offline. For production changes, regenerate from pinned sources and run the full reference and browser checks with `plate-evidence --require-identical`.

### Capture browser and SVG evidence

Use `capture-plates` for the real workshop page. Chrome is required. Override detection with `CHROME_BIN` or `--chrome=...`. Pass `--url` for a different workshop origin. For lettering trials, see [font probes](font-probes.md).

```sh
run_dir=$(mktemp -d /tmp/platekit.XXXXXX)
bun run capture-plates --states=GA --output-dir="$run_dir/browser"
bun run capture-plates --states=NY,SC --hide-reference-registration --output-dir="$run_dir/masked"
bun run capture-plates --states=FL --mounting-holes=round --registration-sticker-areas --output-dir="$run_dir/features"
bun run audit-plates --states=GA --include-outlines --output-dir="$run_dir/svg-before"
# After a lossless optimization
bun run audit-plates --states=GA --include-outlines --baseline="$run_dir/svg-before" --output-dir="$run_dir/svg-after" --require-identical
```

| Evidence | Coverage and limitations |
| --- | --- |
| `compare-plate` | The original crop is the scoring input. Live text and registrations are excluded. Whole text regions dominated by fixed outlines are scored. Inspect `settings.scoredTextRects`. |
| `audit-plates` | The default artwork mode removes live text and grouped lettering and registrations. Bare paths remain. `--include-outlines` retains both groups and still excludes live text. Ordinary audits can reuse a raster for byte-identical SVGs. `--require-identical` renders both SVGs independently and compares decoded RGBA pixels at the workshop widths and 1000px. |
| `capture-plates` | Check the PNG at both widths, the fonts actually used and the canonical, anonymized and custom samples. The text JSON records live text and outlined runs separately, including transformed viewBox bounds and overflow flags. Bounds alone cannot establish readability or absence of overlaps. |
| `audit.json` | Each snapshot records rendered SVG bytes, gzip bytes, elements, paths and path characters. The separate `bundle` field reports minified standalone production ESM bytes and level-9 gzip bytes including helpers and excluding React and fonts. These figures do not measure runtime performance. |

The workshop imports the optional local stylesheet. Registration glyphs use outlines and need no loaded face. An empty live text list can coexist with visible lettering. Check active live faces for fallback. Additional font probe candidates may require network access.

Pass mise flags after `--`, for example `mise run plate-evidence -- --state=GA --output-dir="$run_dir/snapshot"`.

## Reference material and history

- `tools/artwork/references.ts`: selected designs, source URLs, original dimensions, crop bounds, samples, notes, and close-ups.
- `references/originals/`: 305 preserved scoring crops, including replacements from official samples and issued-plate photographs. `original-references.json` records provenance and checksums.
- `references/cleaned/`: 51 reconstructions, including two rejected copies retained for auditing. The manifest records provenance and display restrictions.
- `references/masters/`: unmodified higher-resolution artwork for visual inspection.
- `workshop/public/ny-plate-bg.svg`: legacy New York background asset.
- `src/fonts/` and `src/fonts.css` supply the optional local preview faces and notices.
- `docs/history/reference-material/roasts-comparisons/`: complete historical comparison cache at extraction, including older crop variants and the previous summary. It is archival and never treated as current scores.
- [Historical plate work](history/plate-comparisons.md): historical plate work, calibration decisions, and known limitations. References to old `/tmp` evidence describe past work; those temporary artifacts are not guaranteed to exist.
- `.agents/skills/`: repository-local comparison, improvement and optimization skills, including measured findings; the audit CLI lives in `tools/artwork/cli/audit.ts`.

Source code uses the repository's MIT license. The npm package excludes reference photographs and reconstructed derivatives. Their provenance is recorded separately. Redistributable fonts ship with their own licenses and notices.

See [contributing](contributing.md) for repository boundaries and the React development workflow. Shared display widths are in `tools/artwork/config.ts`; development samples and source filenames are in `tools/artwork/metadata.ts`.

## Traced lettering

The trace generator stores coordinate differences in integer tenths of a plate unit. It keeps plain SVG syntax for paths that cannot be reconstructed exactly or would grow. Each export is a function returning the original path string. Call it at render time, for example `d={NY_STATE()}`. The first call decodes the path and subsequent calls reuse the cached string. Use the generated preview SVG to inspect the underlying curves.

Where a state publishes clean, high-resolution artwork (official state art, or public-domain/CC0 scans), its fixed lettering and small emblems are traced instead of typeset. Each state has a config in `tools/artwork/traces/<st>.ts` with the source URL, its SHA-256, where the scoring reference's plate sits in the source, and the colour test and plate-unit box for each shape. Sources are fetched and checksum-pinned at generation time; no image is committed. A config may export several sources when a state's lettering comes from different images (pass `--source=N` to the align and preview tools).

```sh
bun run tools/artwork/cli/align-source.ts --state=TX --plate=x,y,width,height --out=/tmp/tx-align.png  # refine the plate rectangle
bun run tools/trace-lettering.ts --states=TX                                                         # writes src/internal/traces/tx.ts
bun run tools/artwork/cli/trace-preview.tsx --state=TX --out=/tmp/tx-trace                            # source vs ours, per traced box
```

For offline regeneration use `bun run tools/trace-lettering.ts --states=NY --image=/path/to/original.jpg`. Supply the original bytes matching the pinned SHA-256, including the original document for a PDF. Specify one state and repeat `--image` for each source in configuration order. A scoring crop or cleaned image cannot substitute for the pinned source. Check that rerunning the generator reproduces the same output.

Put colour cuts at half coverage between ink and background. Use `smooth` in plate units for noisy photo edges and lower `minArea` for small dots or counters. A trace replacing a font wordmark lists its probe ID in `replaces`. Rerun `bun run tools/outline-glyphs.ts` after changing replacements. The comparator retains fixed outlines and scores eligible regions as described above. Check bare traced emblems in the artwork diff as well.
