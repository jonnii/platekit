# Plate lettering

Inspect the component and rendered SVG first. A plate can use several approaches at once.

| Target | Source of truth | Evidence |
| --- | --- | --- |
| Live SVG text | Component or BaselinePlate styles and applicable fonts | Loaded face, browser bounds, screenshot |
| Fixed font outline | `Lettering`, selections and `tools/outline-glyphs.ts` | [Font probes](../../../../docs/font-probes.md), generated outlines, browser |
| Traced name, motto or emblem | `tools/artwork/traces/<state>.ts` and pinned source | High-resolution source close-ups and reference comparison |
| Registration | `Registration`, its selected glyph face and state layout | Browser samples, glyph coverage, order, spacing and fit |

Use the [trace commands](../../../../docs/artwork-workflow.md#traced-lettering) to align the source, edit ink tests or search boxes, regenerate and compare close-ups. Keep any local original checksum-pinned. Trace the individual ink layers, including counters and outline separation. A transparent gap can expose scenery through a printed white edge. Check paint order at card size. Ensure regeneration reproduces the candidate byte-for-byte. Avoid hand-editing generated paths.

For font trials, confirm that a matching target and loaded candidate exist. Traces have no source face to swap. If a trace supersedes a font wordmark, check `replaces`. Regenerate font outlines when selections or replacements change. Review every affected state for shared faces and preserve font notices. Never equate a loaded UI face with a validated glyph.

Preserve `cleanRegistration`, grouping and fixed separators. Check canonical, anonymized, short, long, custom and empty samples for dropped or duplicated characters, clipping and overlap. Confirm outlines in browser captures even when the live text list is empty.

Check `scoredTextRects` for fixed words. Converting live text to outlines can change coverage and invalidate a regression comparison. Use matched close-ups and report the new baseline separately. For lossless changes, include outlines in the audit and test glyphs beyond the canonical sample.
