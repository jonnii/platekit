import { expect, it } from "bun:test";
import { mkdtemp, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { createElement } from "react";
import sharp from "sharp";
import { prepareComparison } from "../../tools/artwork/comparison/compare";
import { compareStates } from "../../tools/artwork/comparison/batch";
import { scoresFromReport } from "../../tools/artwork/comparison/data";
import { assertComparable } from "../../tools/artwork/comparison/regression";

const reference = "references/originals/ny.jpg";

it("writes only the JSON report in scores-only mode, with the full comparison's measurements", async () => {
  const root = await mkdtemp(path.join(tmpdir(), "platekit-reports-"));
  try {
    async function run(mode: string) {
      const output = path.join(root, mode);
      const child = Bun.spawn([process.execPath, "run", "compare-plate", "--state=NY",
        `--reference=${reference}`, `--output-dir=${output}`, ...(mode === "scores" ? ["--scores-only"] : [])],
        { stdout: "ignore", stderr: "pipe" });
      const errors = await new Response(child.stderr).text();
      expect(await child.exited, errors).toBe(0);
      return Bun.file(path.join(output, "ny-plate-report.json")).json();
    }
    const full = await run("full");
    const scores = await run("scores");
    expect(await readdir(path.join(root, "scores"))).toEqual(["ny-plate-report.json"]);
    expect(Object.keys(scores.outputs)).toEqual(["reportJson"]);
    expect(scores.topDiffBlobs).toBeUndefined();
    expect(full.topDiffBlobs.length).toBeGreaterThan(0);
    expect(scores.settings).toEqual(full.settings);
    expect(scores.alignment).toEqual(full.alignment);
    expect(scores.calibration).toEqual(full.calibration);
    expect(scores.metrics).toEqual(full.metrics);
    const crop = (file: string) => sharp(file).ensureAlpha().raw().toBuffer();
    const band = await sharp(full.outputs.renderedNormalized).extract({
      left: 0, top: 0, width: full.settings.width, height: (await sharp(full.outputs.topRendered).metadata()).height!,
    }).ensureAlpha().raw().toBuffer();
    expect(band.equals(await crop(full.outputs.topRendered))).toBe(true);
  } finally {
    await rm(root, { recursive: true, force: true });
  }
}, 20000);

it("pins the sample and invalidates reference analysis when lettering coverage changes", async () => {
  const compare = await prepareComparison("NY", reference);
  const original = await compare();
  const other = await compare({ plateText: "CUSTOM12345" });
  expect(() => assertComparable(original, other)).toThrow("differ");
  const blank = await compare({ render: () => createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg", width: 1000, height: 500,
  }) });
  expect(blank.settings.scoredTextRects).toHaveLength(0);
  expect(blank.metrics.agreement.coveragePct).toBeLessThan(original.metrics.agreement.coveragePct);
  expect(() => assertComparable(original, blank)).toThrow("differ");
  const text = await compare({ withText: true });
  expect(text.metrics.agreement.coveragePct).toBeGreaterThan(original.metrics.agreement.coveragePct);
  expect(() => assertComparable(original, text)).toThrow("differ");
  const restored = await compare();
  expect(restored.settings).toEqual(original.settings);
  expect(restored.metrics).toEqual(original.metrics);
}, 20000);

it("reuses a worker across states and isolates a bad reference checksum", async () => {
  const entries = await compareStates(["NY", "GA", "ME"], async (state, worker) => {
    const job = { state, referencePath: `references/originals/${state.toLowerCase()}.jpg` };
    if (state === "GA") {
      await expect(worker.score({ ...job, sha256: "incorrect" })).rejects.toThrow("checksum");
    }
    return { state, status: "ready", scores: await worker.score(job) };
  }, 1);
  for (const entry of entries) {
    const compare = await prepareComparison(entry.state, `references/originals/${entry.state.toLowerCase()}.jpg`);
    expect(entry.scores).toEqual(scoresFromReport(await compare(), entry.state));
  }
}, 20000);

it("matches fresh regional scores after a local edit or threshold change on the same mask", async () => {
  const drawing = (fill: string) => () => createElement("svg", {
    xmlns: "http://www.w3.org/2000/svg", width: 1000, height: 500,
  }, createElement("rect", { x: 36, y: 20, width: 145, height: 65, fill }));
  const compare = await prepareComparison("NY", reference);
  const settings = { align: false, calibrate: false };
  const initial = await compare({ ...settings, render: drawing("#fff") });
  const changed = { ...settings, render: drawing("#222") };
  const edited = await compare(changed);
  expect(edited.settings.comparisonKey).toBe(initial.settings.comparisonKey);
  expect(edited.metrics.topBand).not.toEqual(initial.metrics.topBand);
  expect(edited.metrics.bottomColumns).toEqual(initial.metrics.bottomColumns);
  expect(edited.metrics).toEqual((await (await prepareComparison("NY", reference))(changed)).metrics);
  const relaxed = { ...changed, threshold: 0.7 };
  const rescored = await compare(relaxed);
  expect(rescored.metrics.full).not.toEqual(edited.metrics.full);
  expect(rescored.metrics).toEqual((await (await prepareComparison("NY", reference))(relaxed)).metrics);
}, 15000);
