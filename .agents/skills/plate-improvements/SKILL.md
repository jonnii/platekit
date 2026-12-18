---
name: plate-improvements
description: Create, redraw or refine a Platekit license plate, its scenery, lettering or registration layout. Use plate-compare for recommendations and diagnosis alone, and plate-svg-optimization for preserving appearance while reducing cost.
---

# Create or improve a Platekit design

Follow the user's requested design, vintage and scope. When a request combines selection and implementation, choose using the [comparison guidance](../plate-compare/SKILL.md) and improve the selected design. A preference alone does not authorize a redraw.

Work from the repository root. Locate the component in `src/registry.ts`, its file and sample in `tools/artwork/metadata.ts`, and the selected reference in `tools/artwork/references.ts`. Check the actual artwork and any reliable example of the same design. A novelty photo can clarify geometry but may contain inaccurate colors, type or hardware.

## Choose the work

- For a new design, variant, or replacing a generic layout with custom artwork, read [creation](references/creation.md).
- For a wordmark, motto, glyph, or serial layout, read [lettering](references/lettering.md).
- For scenery, composition, color, or other realism changes, read [visual refinement](references/visual-refinement.md).

## Before and after

For named iterations use [experiment sessions](../../../docs/artwork-workflow.md#iterate-on-a-plate). Start before editing, record one trial per coherent change, then inspect the saved captures at both widths. For Georgia, use a bounded lettering sweep when it fits the target. Review any proposed spacing, counters and contour changes before applying them. Accept only a visually reviewed trial that passes the gates. Preview layered traces in a fresh output directory before regenerating shared paths.

Use the [shared evidence procedure](../../../docs/artwork-workflow.md). Save the accepted working version before editing, including uncommitted improvements and imported artwork. Inspect crop provenance, coverage, alignment and calibration before trusting a score. Keep the reference and settings fixed. When the profile needs correction, remeasure both versions under it.

Work on one coherent visual group at a time. Keep editable, deterministic React SVG, the common outline, accessibility and registration behavior. Use per-instance `useId()` resources. Preserve optional holes and sticker areas as opt-in features. Keep reference notes accurate and photos outside runtime code.

Inspect the real workshop at both sizes. Run the regression check, investigate failed regions, verify the relevant behavior and refresh comparisons after final edits. Stop at a verified visible improvement. Report what changed, comparable before/after results, browser and test findings, limitations and the local comparison link. Keep separate designs, commits and publication within the requested scope.
