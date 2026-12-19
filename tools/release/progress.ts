import { ARTWORK_STATES } from "../artwork/metadata";
import { sourceKind } from "../artwork/references";

export function referenceCoverage() {
  const sources = new Set(["Agency sample", "Agency PDF", "Issued scan", "Plate photo"]);
  return ARTWORK_STATES.filter(key => sources.has(sourceKind(key))).sort();
}
if (import.meta.main) await Bun.write("site/src/coverage.json", JSON.stringify(referenceCoverage()) + "\n");
