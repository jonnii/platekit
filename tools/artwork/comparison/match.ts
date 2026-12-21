import { COMPARISON_WIDTHS } from "../config.ts";
import type { ComparisonRow } from "./data.ts";

// A workshop prioritization heuristic. Keep the underlying comparison reports
// and the acceptance gates independent of the availability of Chrome captures.
export const matchWeights = { shape: 40, pixels: 30, lettering: 15, registration: 15 } as const;

function browserMean(browser: ComparisonRow["browser"], field: "lettering" | "registration") {
  if (!browser || browser.sizes.length !== COMPARISON_WIDTHS.length) return null;
  if (field === "registration" && !browser.serial) return null;
  let sum = 0;
  for (const width of COMPARISON_WIDTHS) {
    const value = browser.sizes.find(size => size.width === width)?.[field];
    if (value == null) return null;
    sum += value;
  }
  return sum / COMPARISON_WIDTHS.length;
}

export function matchDetails(row?: ComparisonRow) {
  const agreement = row?.status === "ready" ? row.scores?.agreement : undefined;
  if (!agreement || agreement.pixelAgreement == null || agreement.shapeAgreement == null) return null;

  const { pixelAgreement: pixels, shapeAgreement: shape, coveragePct: coverage } = agreement;
  const lettering = browserMean(row?.browser, "lettering");
  const registration = browserMean(row?.browser, "registration");
  const parts = { shape, pixels, lettering, registration };
  let total = 0, weight = 0;
  for (const key of Object.keys(matchWeights) as (keyof typeof matchWeights)[]) {
    const value = parts[key];
    if (value == null) continue;
    total += matchWeights[key] * value;
    weight += matchWeights[key];
  }

  const flags: string[] = [];
  if (shape < 40) flags.push("Weak shape match");
  if (coverage < 30) flags.push("Limited artwork coverage");
  const suspect = pixels >= 80 && flags.length > 0;
  return { ...parts, coverage, score: total / weight, partial: weight < 100, flags, suspect };
}

export function artworkMatch(row?: ComparisonRow) {
  return matchDetails(row)?.score ?? null;
}
