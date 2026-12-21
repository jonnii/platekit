import { describe, expect, it } from "bun:test";
import { rankComparisons, type ComparisonRow } from "../../tools/artwork/comparison/data";
import { artworkMatch, matchDetails } from "../../tools/artwork/comparison/match";

// Rounded snapshot of the Nevada agency sample. The broad lavender field
// agrees in color even though the reflected ridgeline is missing.
function tahoe(): ComparisonRow {
  return {
    state: "NV-LAKE-TAHOE", status: "ready",
    scores: {
      agreement: {
        version: 2, pixelAgreement: 92.27, shapeAgreement: 7.32, colorAgreement: 85.19,
        backgroundColorAgreement: 83.15, coveragePct: 28.47, detailSharePct: 45.63, features: [],
      },
      structural: 85.41, top: 82.23, bottom: 96.15, scenic: 84.80, edgeF1: .049, ssim: -.09, weakestRegion: "Frame",
    },
    browser: {
      fingerprint: "current", serial: "00000", fonts: ["Georgia", "Bebas Neue"],
      sizes: [
        { width: 340, lettering: 49.61, registration: 23.45, rim: 67.42 },
        { width: 460, lettering: 47.35, registration: 24.25, rim: 63.78 },
      ],
    },
  };
}

describe("workshop artwork match", () => {
  it("detects missing shapes despite high pixel agreement and includes both text sizes", () => {
    const match = matchDetails(tahoe())!;
    expect(match).toMatchObject({ suspect: true, partial: false, flags: ["Weak shape match", "Limited artwork coverage"] });
    expect(match.lettering).toBeCloseTo(48.48);
    expect(match.registration).toBeCloseTo(23.85);
    expect(match.score).toBeCloseTo(41.46);
  });

  it("prioritizes an incomplete drawing above a closer drawing with fewer matching pixels", () => {
    const closer = tahoe();
    closer.state = "OTHER";
    Object.assign(closer.scores!.agreement, { shapeAgreement: 75, pixelAgreement: 70 });
    expect(rankComparisons([closer, tahoe()]).map(row => row.state)).toEqual(["NV-LAKE-TAHOE", "OTHER"]);
  });

  it("keeps real zeroes, omits a missing term and ignores the rim score", () => {
    const row = tahoe();
    for (const size of row.browser!.sizes) Object.assign(size, { lettering: 0, registration: 100, rim: 100 });
    const full = artworkMatch(row)!;
    row.browser!.sizes[0].rim = 0;
    row.browser!.sizes[1].registration = null;
    const partial = matchDetails(row)!;
    expect(partial).toMatchObject({ partial: true, lettering: 0, registration: null });
    expect(partial.score).toBeCloseTo((full - 15) / .85);
    row.browser!.sizes[1].registration = 100;
    row.browser!.serial = "";
    expect(artworkMatch(row)).toBe(partial.score);
  });

  it("requires both expected widths, including when a capture is duplicated", () => {
    const row = tahoe();
    row.browser!.sizes[1].width = 340;
    expect(matchDetails(row)).toMatchObject({ partial: true, lettering: null, registration: null });
    expect(artworkMatch(row)).toBe(artworkMatch({ ...row, browser: undefined }));
  });

  it("flags either weak shapes or low coverage at the high pixel threshold", () => {
    const row = tahoe();
    const agreement = row.scores!.agreement;
    Object.assign(agreement, { pixelAgreement: 80, shapeAgreement: 75 });
    expect(matchDetails(row)?.suspect).toBe(true);
    agreement.coveragePct = 30;
    expect(matchDetails(row)?.suspect).toBe(false);
    agreement.shapeAgreement = 39;
    expect(matchDetails(row)?.suspect).toBe(true);
    agreement.pixelAgreement = 79;
    expect(matchDetails(row)?.suspect).toBe(false);
  });

  it("keeps unmeasured artwork out of the ranking even with browser data", () => {
    const row = tahoe();
    row.scores!.agreement.shapeAgreement = null;
    expect(artworkMatch(row)).toBeNull();
    expect(artworkMatch({ ...tahoe(), status: "stale" })).toBeNull();
    expect(artworkMatch()).toBeNull();
  });
});
