import { expect, it, mock } from "bun:test";
import { renderToStaticMarkup as render } from "react-dom/server";
import { artworkMatch, matchDetails } from "../../tools/artwork/comparison/match.ts";
import type { ComparisonRow } from "../../tools/artwork/comparison/data.ts";
import { loadComparisons } from "../../tools/artwork/comparison/store.ts";
import { COMPARISON_WIDTHS } from "../../tools/artwork/config.ts";

mock.module("virtual:plate-component-sizes", () => ({
  default: {
    GA: { bytes: 12345, gzipBytes: 4321 },
    "GA-PEACH": { bytes: 23456, gzipBytes: 5678 },
  },
}));
const { default: ComparePage } = await import("../../workshop/src/ComparePage.tsx");
const { MatchBreakdown, MatchWarnings, Score } = await import("../../workshop/src/components/ArtworkMatch.tsx");

it("opens priorities without rendering every comparison", () => {
  const page = render(<ComparePage />);
  expect(page).toContain('id="priorities"');
  expect(page).toContain('href="/compare?view=all"');
  expect(page).toContain(">Artwork match</th>");
  expect(page).not.toContain(">Shape</th>");
  expect(page).toContain("Check high pixel scores");
  expect(page).toContain("Incomplete browser scores");
  expect(page).not.toContain('id="plate-detail"');
});

it("keeps the selected design and capture targets together without the ranking table", () => {
  const page = render(<ComparePage state="GA" plate="ABC123" />);
  expect(page).not.toContain('id="priorities"');
  expect(page.match(/>Artwork match</g)).toHaveLength(1);
  const detail = page.split('id="plate-detail"')[1]!;
  expect(detail).not.toContain("Artwork match");
  expect(detail).toContain('name="matchSerial"');
  for (const width of COMPARISON_WIDTHS) expect(detail).toContain(`data-review-width="${width}"`);
  expect(detail).toContain('data-preview="blank"');
  expect(detail).toContain('data-preview="sample"');
});

it("shows the selected variant's JS and gzip sizes before scores load", () => {
  const page = render(<ComparePage state="GA-PEACH" />);
  expect(page).toContain(">JS</dt>");
  expect(page).toContain("23.5 kB");
  expect(page).toContain(">gzip</dt>");
  expect(page).toContain("5.7 kB");
  expect(page).not.toContain("12.3 kB");
});

it("shows the workshop score and partial measurements, preserving zero and excluding stale results", () => {
  const row: ComparisonRow = {
    state: "GA", status: "ready",
    scores: {
      agreement: {
        version: 2, pixelAgreement: 0, shapeAgreement: 0, colorAgreement: 92,
        backgroundColorAgreement: 95, coveragePct: 40, detailSharePct: 20, features: [],
      },
      structural: 64, top: 70, bottom: 60, scenic: 58, edgeF1: 0.8, ssim: 0.9, weakestRegion: "Sky",
    },
  };
  expect(render(<Score value={artworkMatch(row)} />)).toContain("0.0%");
  row.scores!.agreement.pixelAgreement = 91;
  const match = matchDetails(row)!;
  expect(render(<Score value={match.score} />)).toContain("39.0%");
  expect(render(<MatchBreakdown match={match} />)).toContain("Pixels 91.0%");
  const warnings = render(<MatchWarnings match={match} />);
  expect(warnings).toContain("Artwork only");
  expect(warnings).toContain("Weak shape match");
  expect(warnings).toContain("Check high pixel score");
  expect(artworkMatch({ ...row, status: "stale" })).toBeNull();
  expect(artworkMatch({ ...row, status: "error" })).toBeNull();
  row.scores!.agreement.pixelAgreement = null;
  expect(artworkMatch(row)).toBeNull();
});

it("loads only the selected design, even for a variant", async () => {
  expect((await loadComparisons("GA-PEACH")).rows.map(row => row.state)).toEqual(["GA-PEACH"]);
  expect((await loadComparisons("UNKNOWN")).rows).toEqual([]);
});
