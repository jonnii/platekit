---
name: plate-compare
description: Choose the next Platekit design, compare plates, diagnose a mismatch or review a proposed redraw. Return evidence and a recommendation without changing artwork. For implementation use plate-improvements, and for cost audits use plate-svg-optimization.
---

# Compare Platekit artwork

A state preference guides the recommendation. Only change source files when the user asks for implementation. Temporary measurements and a dashboard refresh are fine for a comparison. Preserve the chosen design and distinguish a different base or vintage from a drawing error.

## Select or diagnose

- Expand **Review first** in the workshop to check source type, alignment sensitivity, white patches and live lettering. Treat these flags as leads. Use the [experiment viewer](../../../docs/artwork-workflow.md#iterate-on-a-plate) for saved comparisons, with the uncalibrated heatmap and mask. Treat additional Georgia regions as diagnostic crops with possible neighboring artwork. Keep reviews read-only.

- For prioritization, run `bun run compare-plates` from the repository root and inspect the workshop's priorities. For a named design, start with its direct comparison. Follow the [shared evidence procedure](../../../docs/artwork-workflow.md) for commands and browser setup.
- Rank only fresh, ready rows with numeric feature pixel agreement. Inspect the per-state results even after a successful batch. A frame alone can be measured while the plate remains unranked. Report absent, stale, failed and insufficient coverage separately.
- Inspect the actual candidate pairs at both widths from `tools/artwork/config.ts`. Compare the same design against the preserved original. Cleaned images are display aids. Check whether photo lighting, perspective, a different base, or the sample serial explains the discrepancy. Weigh the user's preference, visibility at card size and feasibility alongside the score.
- For a suspected regression, compare the accepted working version with the candidate under the same inputs. Require matching comparison keys. If coverage changed, report that separately and use matched visual evidence. Keep masks and thresholds fixed.

## Read the report

Start with `metrics.agreement`, including ranked features, coverage and detail share. Check the raw render, scoring mask, diff blobs, worst columns, alignment and neutral patches. Compare shape and color alongside pixel agreement. The calibrated region scores, SSIM and edge F1 are diagnostics. A feature name alone does not establish that its content was measured.

Inspect `settings.scoredTextRects` before attributing a result to outlined lettering. Verify live text, registration layout and optional overlays in the browser. If the dashboard and fresh single-state scores disagree, report the discrepancy and investigate input freshness.

Finish with the recommendation or diagnosis, the visible evidence at the relevant size, any coverage caveats and the workshop link. Keep a request for review or selection read-only even if it names a state.
