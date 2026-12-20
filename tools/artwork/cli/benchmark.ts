/** Time the scoring engine without process startup, the workshop or dashboard cache. */
import { deepStrictEqual } from "node:assert";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { parseArgs } from "node:util";
import { compareForDashboard, prepareComparison } from "../comparison/compare.tsx";
import { dashboardScores, scoresFromReport } from "../comparison/data.ts";
import { referencePath } from "../paths.ts";
import { originalReference } from "../reference-assets.ts";
import { PLATE_REFERENCES } from "../references.ts";

const { values } = parseArgs({
  args: process.argv.slice(2),
  options: { states: { type: "string", default: "NY" }, runs: { type: "string", default: "5" } },
});
const runs = Number(values.runs);
if (!Number.isSafeInteger(runs) || runs < 1) throw new Error("--runs must be a positive integer");

function median(times: number[]) {
  times.sort((a, b) => a - b);
  return Math.round((times[Math.floor((times.length - 1) / 2)] + times[Math.floor(times.length / 2)]) / 2);
}

const imageDirectory = await mkdtemp(path.join(tmpdir(), "platekit-benchmark-"));
try {
  for (const state of values.states.toUpperCase().split(",")) {
    const ref = PLATE_REFERENCES.find((r) => r.state === state);
    const crop = ref && originalReference(ref);
    if (!crop) throw new Error(`${state} needs a preserved scoring crop`);
    const prepare = () => prepareComparison(state, referencePath(crop.src), crop.sha256);
    const reuse = await prepare();
    const expected = await reuse();
    const expectedScores = scoresFromReport(expected, state);
    const modes = {
      full: async () => (await prepare())({ imageDirectory }),
      scores: async () => (await prepare())(),
      reused: () => reuse(),
      dashboard: () => compareForDashboard(state, referencePath(crop.src), crop.sha256),
    };
    const timings: Record<keyof typeof modes, number[]> = { full: [], scores: [], reused: [], dashboard: [] };
    const order = Object.keys(modes) as (keyof typeof modes)[];
    for (let i = 0; i < runs; i++) {
      for (const mode of order) {
        const start = performance.now();
        const report = await modes[mode]();
        timings[mode].push(performance.now() - start);
        deepStrictEqual(report.settings, expected.settings);
        deepStrictEqual(report.alignment, expected.alignment);
        deepStrictEqual(report.calibration, expected.calibration);
        deepStrictEqual(report.diagnostics, expected.diagnostics);
        if (mode === "dashboard") deepStrictEqual(dashboardScores(report, state), expectedScores);
        else deepStrictEqual(report.metrics, expected.metrics);
      }
      order.reverse();
    }
    console.log(`${state} median of ${runs} runs (ms) — full ${median(timings.full)}, scores only ${median(timings.scores)}, reused crop ${median(timings.reused)}, dashboard ${median(timings.dashboard)}`);
  }
} finally {
  await rm(imageDirectory, { recursive: true, force: true });
}
