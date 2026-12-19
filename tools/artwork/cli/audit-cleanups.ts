import sharp from "sharp";
import { cleanupChanges } from "../cleanup-audit";
import { ARTWORK_HEIGHT as height, ARTWORK_WIDTH as width } from "../config";
import { artworkProps } from "../metadata";
import { optionalFeatureRects, referenceCleanupRects } from "../optional-features";
import { referencePath } from "../paths";
import { PLATE_PROFILES } from "../profiles";
import { cleanupRecord, originalReference } from "../reference-assets";
import { PLATE_REFERENCES } from "../references";
import manifest from "../../../references/cleaned-references.json";

async function luminance(src: string, sha256: string) {
  const bytes = await Bun.file(referencePath(src)).bytes();
  if (new Bun.CryptoHasher("sha256").update(bytes).digest("hex") !== sha256) {
    throw new Error(`Checksum mismatch for ${src}`);
  }
  const pixels = await sharp(bytes).resize(width, height, { fit: "fill" }).flatten({ background: "white" }).greyscale().raw().toBuffer();
  return { width, height, pixels };
}

const rows = [];
for (const ref of PLATE_REFERENCES) {
  const { state } = ref;
  const original = originalReference(ref);
  const entry = manifest[state as keyof typeof manifest];
  const record = cleanupRecord(ref);
  if (original && !entry && artworkProps(state).variant) continue; // No reconstructed display copy.
  if (!record && original?.replaces && original.replaces === entry?.source) {
    console.error(`${state}: archived cleanup belongs to the previous source. Skipping.`);
    continue;
  }
  if (!original || !entry || !record) throw new Error(`Missing reference for ${state}`);
  const cleanup = "serialCleanup" in entry ? entry.serialCleanup : entry.optionalFeatureCleanup;
  const serial = PLATE_PROFILES[state].textRects.filter(r => r.y <= height / 2 && r.y + r.height >= height / 2);
  const changes = cleanupChanges(await luminance(original.src, original.sha256),
    await luminance(entry.src, cleanup.sha256), serial, [...optionalFeatureRects(state), ...referenceCleanupRects(state)]);
  rows.push({ state, rejected: record.rejected, changes });
}
if (process.argv.includes("--json")) {
  console.log(JSON.stringify(rows, null, 2));
} else {
  console.log("Review candidates at 1000 × 500. Largest three per plate, by pixel area.");
  const flagged = rows.filter(row => row.changes.length);
  for (const { state, rejected, changes } of flagged) {
    console.log(state, rejected ? "(rejected)" : "", changes.length, changes.slice(0, 3).map(r =>
      `${r.kind} ${r.width}×${r.height} at ${r.x},${r.y} (${r.area}px)`).join(" | "));
  }
  console.log(`${flagged.length} of ${rows.length} pairs need inspection. A difference alone does not establish an error.`);
}
