---
name: plate-svg-optimization
description: Rank Platekit designs by file size, test lossless JavaScript bundle savings, and reduce SVG geometry or render work while preserving reference fidelity. Use for plate complexity audits and optimization passes. Use plate-improvements for visual redraws.
---

# Plate SVG Optimization

Optimize the existing editable React/SVG artwork. Preserve the user's chosen designs and accepted working-tree changes. An audit request calls for findings and temporary experiments; an implementation request authorizes retaining verified optimizations. Do not turn an optimization into a redraw.

## Find the actual cost

For file size reviews, start with `bun run size-opportunities`. It ranks by standalone JavaScript gzip and trials reversible trace packing for the five heaviest designs in a temporary copy. Use `--top=all` to find smaller designs with large savings or `--by=svg` to prioritize heavy SVGs. See [the command and report](../../../docs/artwork-workflow.md#find-size-savings).

The trace generator packs paths by default and each path decodes once on first use. Use `--from-unpacked` to measure existing savings against reconstructed plain paths. Report first-use costs separately from warm renders and distinguish shipped savings from remaining opportunities. The command checks exact path reconstruction, full sample SVG equality and outlined pixels. It leaves SVG size unchanged. Inspect generated geometry separately for large SVGs and use the reference and browser checks below before retaining an optimization.

Run Bun from the active Platekit checkout root. Discover components through `src/registry.ts` and samples through `tools/artwork/metadata.ts`; include helper artwork such as `MaineIllustration.tsx`. Source file length is misleading because loops expand into hundreds of nodes or long coordinate strings.

Use [the shared audit CLI](../../../tools/artwork/cli/audit.ts) to snapshot rendered SVGs and measure standalone production ESM and gzip sizes alongside SVG bytes, SVG gzip bytes, element count, path count and path-data length. Run the package command from the repository root:

```bash
run_dir=$(mktemp -d /tmp/plate-opt.XXXXXX)
bun run audit-plates --states=IN,NH,MD --output-dir="$run_dir/before" --include-outlines
```

Omit `--states` to audit the registry. Choose a fresh task-specific output directory; the helper intentionally refuses to overwrite snapshots. It reads display widths from `tools/artwork/config.ts` and also checks 1000px. Element counts include definitions and do not expand the internal instances of `use`; reduced markup is not proof of less painting. Gzipped SVG savings are not JavaScript bundle savings or measured runtime gains.

Distinguish many elements (batching candidates), duplicated geometry (reuse candidates), long contours (geometric simplification candidates), and unnecessarily precise generated numbers. Small source loops can still do substantial work on every render. Move deterministic, prop-independent path generation to module constants when helpful; keep per-instance resource IDs separate.

## Choose transformations by their paint behavior

- Batch disjoint marks with identical paint into a compound path. Begin every component with an absolute `M` and preserve closures, fill rules, stroke width, caps, joins, and transforms. Retain meaningful visual groups for editing.
- Matching colors alone do not justify merging. Overlap, antialiasing, fill/stroke ordering, per-element opacity, masks, and filters can change compositing. Grouping by color can reorder differently colored marks. Explicitly inspect intersections.
- Reuse identical geometry with a path in `defs` and `use` instances. Preserve each instance's clipping, fill, opacity, transform, and drawing order. Keep resource IDs derived from per-instance `useId()`. Warped geometry may depend on absolute position; translated copies are not necessarily equivalent.
- Round generated coordinates only in their actual coordinate system. On a 1000-unit viewBox, two decimals can remove floating-point noise with tiny displacement; on a normalized fruit or leaf later scaled up, the same rounding can visibly change contours. Apply rounding to selected geometry, not a blanket regex over JSX, IDs, text, or arbitrary numeric attributes.
- Simplify long contours separately from reducing node count. Protect recognizable silhouettes, negative spaces, feathers, needles, and seals. Preserve strokes that encode outlines, relief, or hide seams between adjacent fills.

Read [references/findings.md](references/findings.md) for measured successes and rejected experiments. Treat its historical numbers as examples, not current rankings or automatic permission to apply a transformation.

## Prove preservation

Use the [shared evidence procedure](../../../docs/artwork-workflow.md) before editing and again for every affected state. For an exact optimization, pass `--require-identical` on the candidate evidence run. A geometry-only audit can pass with a missing wordmark. For standalone SVG verification, run the following against the snapshots above.

```bash
bun run audit-plates --states=IN,NH,MD --baseline="$run_dir/before" --output-dir="$run_dir/after" --include-outlines --require-identical
```

The default raster removes grouped lettering and registration along with live text. The outlined mode retains both groups and excludes live text. Neither establishes live text fidelity. Compare decoded browser pixels, inspect intersections and verify both widths. For an intentionally approximate change, omit the exact flag, inspect changed pixels, maximum channel delta and affected close-ups, and verify against the reference. Investigate a failed exact gate instead of relaxing it to claim equality.

For generated lettering, follow the [lettering guide](../plate-improvements/references/lettering.md). Regenerate from source, verify reproducibility and check all affected glyphs and plates. Test per-instance SVG relationships when introducing resources.

Report actual retained changes in SVG bytes, nodes, path data and standalone bundle bytes separately, with gzip where relevant. Bundle measurements include helpers per plate. Avoid summing them to estimate a shared application bundle. Report any raster differences, reference checks and browser limitations. Only claim runtime changes from a benchmark.
