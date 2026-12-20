import { expect, it } from "bun:test";
import { mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { prepareSweep, evaluateVariants } from "../../tools/artwork/experiments/evaluate";
import { comparisonFingerprint } from "../../tools/artwork/comparison/store";
import { inputReader } from "../../tools/artwork/plate-inputs";
import { glyphAgreement, prepareGlyphAgreement } from "../../tools/artwork/font-comparison";

it("shares reads only within one snapshot and isolates supplied component bytes", async () => {
  const reader = inputReader();
  const file = "src/plates/GeorgiaPlate.tsx";
  expect(reader.read(file)).toBe(reader.read(file));
  const bytes = await reader.read(file);
  expect(reader.imports(bytes)).toBe(reader.imports(bytes));
  expect(await inputReader().read(file)).not.toBe(bytes);
  const original = await comparisonFingerprint("GA", undefined, reader);
  expect(await comparisonFingerprint("GA", Buffer.from("export default 1"), reader)).not.toBe(original);
  expect(await comparisonFingerprint("GA", undefined, reader)).toBe(original);
  expect(await comparisonFingerprint("GA")).toBe(original);
});

it("keeps sweep results in candidate order and propagates failed imports", async () => {
  const dir = await mkdtemp(path.join(tmpdir(), "platekit-variants-"));
  try {
    const blank = path.join(dir, "blank.ts");
    await writeFile(blank, 'export default () => null');
    const ga = path.resolve("src/plates/GeorgiaPlate.tsx");
    const ny = path.resolve("src/plates/NewYorkPlate.tsx");
    const expected = await (await prepareSweep("GA"))();
    const reports = await evaluateVariants("GA", [ga, ny, ga]);
    expect(reports).toHaveLength(3);
    expect(reports[0].metrics).toEqual(expected.metrics);
    expect(reports[1].metrics).not.toEqual(expected.metrics);
    expect(reports[2].metrics).toEqual(expected.metrics);
    await expect(evaluateVariants("GA", [blank])).rejects.toThrow("Failed to extract SVG");
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}, 30_000);

it("reuses reference glyph edges without retaining candidate edges", () => {
  const glyph = (bits: number[]) => ({ width: 3, height: 3, pixels: Uint8Array.from(bits) });
  const reference = glyph([0,1,0, 1,1,1, 0,1,0]);
  const compare = prepareGlyphAgreement(reference);
  for (const candidate of [reference, glyph([1,1,1, 0,0,0, 0,0,0]), reference]) {
    expect(compare(candidate)).toEqual(glyphAgreement(reference, candidate));
  }
});
