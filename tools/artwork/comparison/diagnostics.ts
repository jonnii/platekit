import { z } from "zod";
import { PLATE_REFERENCES } from "../references.ts";
import { cleanupRecord } from "../reference-assets.ts";
import type { Rect } from "../profiles/index.tsx";
import { rectangleMask } from "./masks.ts";
import type { AgreementMetric } from "./agreement.ts";

// These windows are diagnostics only. They never repartition or reweight the
// scored artwork. Each one inherits all serial, decal and hardware exclusions.
export const artworkWindows: Record<string, Record<string, Rect[]>> = {
  GA: {
    "Peach State": [{ x: 60, y: 53, width: 334, height: 80 }],
    "Georgia": [{ x: 396, y: 53, width: 540, height: 79 }],
    "Flowering tree": [{ x: 18, y: 18, width: 160, height: 35 }, { x: 18, y: 53, width: 42, height: 325 }],
    "Peaches": [{ x: 18, y: 378, width: 151, height: 104 }, { x: 808, y: 378, width: 174, height: 104 }],
    "Orchard": [{ x: 169, y: 383, width: 639, height: 99 }],
    "Sky": [{ x: 245, y: 20, width: 500, height: 33 }, { x: 952, y: 65, width: 28, height: 258 }],
  },
};

export function diagnosticWindows(state: string, width: number, height: number) {
  return Object.entries(artworkWindows[state] ?? {}).map(([label, rects]) => ({
    label, mask: rectangleMask(rects, width, height),
  }));
}

const percent = z.number().min(0).max(100).nullable();
export const diagnosticsSchema = z.object({
  source: z.string(), flags: z.array(z.string()),
  review: z.enum(["Reference", "Typography", "Artwork"]),
  dx: z.number(), dy: z.number(), mae: z.number(), unaligned: percent,
  liveText: z.number(), scoredText: z.number(),
  windows: z.array(z.object({
    label: z.string(), pixels: z.number(), pixelAgreement: percent, colorAgreement: percent, shapeAgreement: percent,
  })),
});

export type Diagnostics = z.infer<typeof diagnosticsSchema>;

export function sourceKind(state: string) {
  const ref = PLATE_REFERENCES.find(item => item.state === state);
  if (!ref) return "Unknown";
  if (state === "OR") return "Agency PDF";
  const host = new URL(ref.src, "https://localhost").hostname;
  if (host.endsWith(".gov") || host === "dot.state.wy.us" || state === "NJ") return "Agency sample";
  if (["cdn.shopify.com", "signsandtagsonline.com", "m.media-amazon.com"].includes(host)) return "Retail sample";
  if (["IL", "MI", "PA"].includes(state)) return "Issued scan";
  if (state === "TX") return "Sample scan";
  if (["CA", "CO", "FL", "LA", "MD", "NV", "DC", "MO", "UT"].includes(state)) return "Plate photo";
  return "Other reference";
}

export function diagnose(state: string, alignment: { dx: number; dy: number; mae: number },
  agreement: { pixelAgreement: number | null; shapeAgreement: number | null; colorAgreement: number | null; coveragePct: number },
  unaligned: number | null, liveText: number, scoredText: number,
  windows: (AgreementMetric & { label: string })[], white: { r: number; g: number; b: number }): Diagnostics {
  const { dx, dy, mae } = alignment;
  const { pixelAgreement, shapeAgreement, colorAgreement, coveragePct } = agreement;
  const source = sourceKind(state);
  const flags: string[] = [];
  if (Math.max(Math.abs(dx), Math.abs(dy)) >= 7) flags.push("Alignment near search limit");
  if (mae > 60) flags.push("High frame error");
  const channels = Object.values(white);
  if (Math.max(...channels) - Math.min(...channels) > 18) flags.push("Check color cast in white patches");
  if ((white.r + white.g + white.b) / 3 < 203) flags.push("Check exposure or white patch placement");
  if (unaligned != null && pixelAgreement != null && Math.abs(unaligned - pixelAgreement) >= 4) flags.push("Sensitive to alignment");
  if (colorAgreement != null && shapeAgreement != null && shapeAgreement - colorAgreement >= 15) {
    flags.push("Check lighting and palette");
  }
  if (coveragePct < 30 || pixelAgreement == null) flags.push("Limited artwork coverage");
  const investigate = flags.length > 0;
  if (source === "Retail sample") flags.push("Verify against issued design");
  const ref = PLATE_REFERENCES.find(item => item.state === state);
  const cleanup = ref && cleanupRecord(ref);
  if (cleanup?.rejected) flags.push("Reconstruction rejected");
  if (ref?.notes?.match(/obscur|inferred|clipped|occlud/i)) flags.push("Source partly obscured");
  if (liveText) flags.push("Live lettering excluded");
  return { source, flags, dx, dy, mae, unaligned, liveText, scoredText, windows,
    review: investigate ? "Reference" : liveText ? "Typography" : "Artwork" };
}
