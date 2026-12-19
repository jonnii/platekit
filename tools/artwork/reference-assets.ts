import cleanedReferences from "../../references/cleaned-references.json" with { type: "json" };
import originals from "../../references/original-references.json" with { type: "json" };
import type { PlateReference } from "./references.ts";

type SourceGeometry = {
  source: string;
  image: PlateReference["image"];
  plate: PlateReference["plate"];
};

type OriginalReference = SourceGeometry & {
  src: string; sha256: string;
  sourceSha256?: string; credit?: string; page?: string; license?: string;
  /** Old source URL, identifying the archived reconstruction for this state. */
  replaces?: string;
  /** Stored size when the crop was downscaled for the repository (scoring resizes to 1000 × 500 anyway). */
  stored?: { w: number; h: number };
};

type Cleanup = SourceGeometry & {
  src: string;
  rejected?: string;
  master?: { src: string; source: string; sha256: string };
  serialMasks?: PlateReference["plate"][];
};

// A replacement source or crop must never silently reuse a previous asset.
function matchingEntry<T extends SourceGeometry>(entries: Record<string, T>, reference: PlateReference) {
  const entry = entries[reference.state];
  if (!entry || entry.source !== reference.src
    || entry.image.w !== reference.image.w || entry.image.h !== reference.image.h
    || (["x", "y", "w", "h"] as const).some((key) => entry.plate[key] !== reference.plate[key])) return undefined;
  return entry;
}

export function originalReference(reference: PlateReference) {
  return matchingEntry<OriginalReference>(originals, reference);
}

export function cleanupRecord(reference: PlateReference) {
  return matchingEntry<Cleanup>(cleanedReferences, reference);
}

export function cleanedReferenceSource(reference: PlateReference) {
  const entry = cleanupRecord(reference);
  return entry?.rejected ? undefined : entry?.src;
}

export function displayReference(reference: PlateReference, hideSerial = false) {
  const entry = cleanupRecord(reference);
  const original = originalReference(reference);
  // The DMV master and its CMS derivative share full-image crop proportions.
  // Where the serial sits on white, cover just its field in the source view.
  const masks = hideSerial && (entry?.master || original) ? entry?.serialMasks : undefined;
  const cleaned = hideSerial && !masks && cleanedReferenceSource(reference);
  if (cleaned) return { src: cleaned, cropped: true, label: "Reconstructed artwork, sample registration removed" };
  const label = entry?.master ? "DMV master" : original ? "Original scoring crop" : "Original reference photo";
  return {
    src: entry?.master?.src ?? original?.src ?? reference.src,
    cropped: !entry?.master && !!original,
    label: masks ? label + ", registration masked" : label,
    masks,
  };
}
