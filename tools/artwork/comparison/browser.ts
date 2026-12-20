import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import sharp from "sharp";
import { ARTWORK_HEIGHT as H, ARTWORK_WIDTH as W } from "../config";
import { optionalFeatureRects } from "../optional-features";
import { referencePath } from "../paths";
import { PLATE_PROFILES, type Rect } from "../profiles";
import { originalReference } from "../reference-assets";
import type { PlateReference } from "../references";
import { measureAgreement } from "./agreement";
import { rectangleMask } from "./masks";

// Fixed source windows allow the layout and typography to move independently
// between trials. Never infer a better comparison window from candidate ink.
export function reviewWindows(state: string) {
  const { textRects } = PLATE_PROFILES[state];
  const serial = (r: Rect) => r.y <= H / 2 && r.y + r.height >= H / 2 && r.height >= 145;
  const registration = textRects.filter(serial);
  const fixed = textRects.filter(r => !serial(r) && r.width >= 180 && r.height >= 25
    && !(state === "ID" && r.x > 750) && !(state === "WY" && r.x > 800));
  const excluded = rectangleMask([
    ...optionalFeatureRects(state),
    ...textRects.filter(r => !fixed.includes(r) && !serial(r)),
  ], W, H);
  const serialMask = rectangleMask(registration, W, H);
  const fixedMask = rectangleMask(fixed, W, H);
  const rim = new Uint8Array(W * H);
  const valid = new Uint8Array(W * H);
  for (let i = 0; i < valid.length; i++) {
    if (excluded[i]) {
      serialMask[i] = fixedMask[i] = 0;
      continue;
    }
    valid[i] = 1;
    if (serialMask[i]) fixedMask[i] = 0;
    const x = i % W, y = Math.floor(i / W);
    if (!serialMask[i] && !fixedMask[i] && Math.min(x, W - 1 - x, y, H - 1 - y) < 35) rim[i] = 1;
  }
  return { valid, serialMask, fixedMask, rim };
}

export async function prepareBrowserReview(ref: PlateReference) {
  const original = originalReference(ref);
  if (!original) throw new Error(`Missing original for ${ref.state}`);
  const bytes = await readFile(referencePath(original.src));
  if (createHash("sha256").update(bytes).digest("hex") !== original.sha256) throw new Error("Original checksum mismatch");
  const { valid, serialMask, fixedMask, rim } = reviewWindows(ref.state);
  const normalize = (image: ReturnType<typeof sharp>) => image.resize(W, H, { fit: "fill" }).flatten({ background: "#fff" }).ensureAlpha().raw().toBuffer();
  return async (png: Buffer, width: number) => {
    const picture = sharp(png);
    const meta = await picture.metadata();
    if (meta.width !== width || meta.height !== width / 2) throw new Error("Unexpected browser clip size");
    // Sample both at the actual display size before applying the engine's
    // fixed 1000 × 500 edge tolerance. Keep the placement unaligned.
    const scaled = await sharp(bytes).resize(width, width / 2, { fit: "fill" }).png().toBuffer();
    const { metrics } = await measureAgreement(await normalize(sharp(scaled)), await normalize(picture), W, H, valid, .15, [
      { label: "Lettering", mask: fixedMask }, { label: "Registration", mask: serialMask }, { label: "Rim", mask: rim },
    ]);
    const [lettering, registration, border] = metrics.features;
    return {
      width, lettering: lettering.ranked ? lettering.shapeAgreement : null,
      registration: ref.serial && registration.ranked ? registration.shapeAgreement : null,
      rim: border.colorAgreement,
    };
  };
}
