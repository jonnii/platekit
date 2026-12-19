import { expect, it } from "bun:test";
import sharp from "sharp";
import { prepareBrowserReview, reviewWindows } from "../../tools/artwork/comparison/browser";
import { referencePath } from "../../tools/artwork/paths";
import { PLATE_REFERENCES } from "../../tools/artwork/references";
import { originalReference } from "../../tools/artwork/reference-assets";
import { referenceGlyphs } from "../../tools/artwork/font-comparison";
import { REGISTRATION_PROBES } from "../../tools/artwork/font-probes";

it("keeps hardware, stickers, the registration and lettering in separate windows", () => {
  const { valid, serialMask, fixedMask, rim } = reviewWindows("AZ");
  const at = (x: number, y: number) => [valid, serialMask, fixedMask, rim].map(mask => mask[y * 1000 + x]);
  expect(at(205, 58)).toEqual([0, 0, 0, 0]);
  expect(at(870, 90)).toEqual([0, 0, 0, 0]);
  expect(at(160, 250)).toEqual([1, 1, 0, 0]);
  expect(at(500, 255)).toEqual([0, 0, 0, 0]);
  expect(at(500, 70)).toEqual([1, 0, 1, 0]);
  expect(at(10, 220)).toEqual([1, 0, 0, 1]);
});

it("measures both text regions on a frame-only plate without changing artwork coverage", async () => {
  const ref = PLATE_REFERENCES.find(r => r.state === "VA")!;
  const measure = await prepareBrowserReview(ref);
  const crop = await sharp(referencePath(originalReference(ref)!.src)).resize(340, 170, { fit: "fill" }).png().toBuffer();
  expect(await measure(crop, 340)).toMatchObject({ lettering: 100, registration: 100, rim: 100 });
  await expect(measure(crop, 460)).rejects.toThrow("clip size");
});

it("extracts each transcribed registration glyph from the replacement photographs", async () => {
  for (const ref of PLATE_REFERENCES.filter(r => originalReference(r)?.replaces)) {
    const probe = REGISTRATION_PROBES.find(p => p.state === ref.state)!;
    const result = await referenceGlyphs(probe);
    expect(result.comparison).toBe("glyphs");
    expect(result.components).toHaveLength(probe.text.length);
  }
});
