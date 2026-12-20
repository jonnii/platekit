import { artworkProps } from "../../tools/artwork/metadata";
import { referencePath } from "../../tools/artwork/paths";
import { describe, expect, it } from "bun:test";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import sharp from "sharp";
import { PLATE_REFERENCES, sourceKind } from "../../tools/artwork/references";
import { cleanupRecord, originalReference } from "../../tools/artwork/reference-assets";
import ny from "../../tools/artwork/traces/ny";
import { cleanedReferenceSource } from "../../tools/artwork/reference-assets";
import cleanedManifest from "../../references/cleaned-references.json";

describe("portable reference assets", () => {
  it("verifies every scoring crop and keeps archived cleanups out of replacement references", async () => {
    for (const ref of PLATE_REFERENCES) {
      const original = originalReference(ref)!;
      expect(original).toBeDefined();
      const pixels = await readFile(referencePath(original.src));
      expect(createHash("sha256").update(pixels).digest("hex")).toBe(original.sha256);
      const meta = await sharp(pixels).metadata();
      const stored = original.stored ?? ref.plate;
      expect([meta.width, meta.height]).toEqual([stored.w, stored.h]);
      // A downscaled crop keeps the crop's proportions.
      expect(Math.abs(stored.w / stored.h - ref.plate.w / ref.plate.h)).toBeLessThan(.005);
      const entry = cleanedManifest[ref.state as keyof typeof cleanedManifest];
      const record = cleanupRecord(ref);
      if (!entry) {
        const props = artworkProps(ref.state);
        if (props.variant) expect(props.state + "-" + props.variant.toUpperCase()).toBe(ref.state);
        else {
          expect(props.state).toBe(ref.state);
          expect(original.page).toStartWith("https://");
        }
        expect(original.sourceSha256).toMatch(/^[a-f0-9]{64}$/);
        expect(original.credit).toBeTruthy();
        expect(cleanedReferenceSource(ref)).toBeUndefined();
        continue;
      }
      if (original.replaces) {
        expect(entry.source).toBe(original.replaces);
        expect(original.credit).toBeTruthy();
        expect(original.sourceSha256).toMatch(/^[a-f0-9]{64}$/);
        if (sourceKind(ref.state) === "Agency sample") {
          expect(original.page).toStartWith("https://");
          expect(new URL(original.page!).origin).toBe(new URL(original.source).origin);
        } else {
          expect(original.page).toStartWith("https://commons.wikimedia.org/wiki/File:");
          expect(original.license).toStartWith("https://creativecommons.org/licenses/");
        }
        expect(record).toBeUndefined();
        expect(cleanedReferenceSource(ref)).toBeUndefined();
      } else {
        expect(record).toBeDefined();
        expect(cleanedReferenceSource(ref)).toBe(record!.rejected ? undefined : record!.src);
      }
      const cleaned = entry.src;
      const cleanup = "serialCleanup" in entry ? entry.serialCleanup : entry.optionalFeatureCleanup;
      expect(cleanup.inputSha256).toMatch(/^[a-f0-9]{64}$/);
      expect(createHash("sha256").update(await readFile(referencePath(cleaned))).digest("hex")).toBe(cleanup.sha256);
      expect(cleaned).not.toBe(original.src);
    }
  });

  it("uses the same unmodified New York master as the lettering tracer", async () => {
    const master = cleanedManifest.NY.master;
    expect(master.source).toBe(ny.url);
    expect(master.sha256).toBe(ny.sha256);
    const pixels = await readFile(referencePath(master.src));
    expect(createHash("sha256").update(pixels).digest("hex")).toBe(master.sha256);
    const meta = await sharp(pixels).metadata();
    expect([meta.width, meta.height]).toEqual([3750, 1950]);
  });

  it("rejects an original crop when source provenance changes", () => {
    const ref = PLATE_REFERENCES[0];
    expect(originalReference({ ...ref, src: "https://example.com/replacement.jpg" })).toBeUndefined();
    expect(originalReference({ ...ref, plate: { ...ref.plate, x: ref.plate.x + 1 } })).toBeUndefined();
    expect(originalReference({ ...ref, image: { ...ref.image, w: ref.image.w + 1 } })).toBeUndefined();
  });
});
