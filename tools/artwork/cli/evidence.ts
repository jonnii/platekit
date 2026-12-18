/** Collect a self-contained plate baseline or check a candidate against one. */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { parseArgs } from "node:util";
import sharp from "sharp";
import { ARTWORK_STATES } from "../metadata.ts";
import { plateInputs } from "../plate-inputs.ts";
import { comparisonFingerprint } from "../comparison/store.ts";

const { values } = parseArgs({
  args: process.argv.slice(2),
  options: {
    state: { type: "string" },
    "output-dir": { type: "string" },
    baseline: { type: "string" },
    url: { type: "string" },
    plate: { type: "string" },
    "no-browser": { type: "boolean" },
    "require-identical": { type: "boolean" },
  },
});
const state = ARTWORK_STATES.find(code => code === values.state?.toUpperCase());
if (!state || !values["output-dir"]) {
  throw new Error("Usage: bun run plate-evidence --state=NY --output-dir=NEW_DIR [--baseline=DIR] [--url=ORIGIN | --no-browser] [--require-identical]");
}
const output = path.resolve(values["output-dir"]);
const baseline = values.baseline && path.resolve(values.baseline);
if (values["require-identical"] && !baseline) throw new Error("--require-identical needs --baseline");
const slug = state.toLowerCase() + "-plate";
const crop = slug + "-reference.jpg";
const report = slug + "-report.json";
const browser = !values["no-browser"];

async function run(script: string, ...args: string[]) {
  const child = Bun.spawn([process.execPath, "run", script, ...args], { stdout: "inherit", stderr: "inherit" });
  if (await child.exited !== 0) throw new Error(`${script} failed. Inspect ${output}`);
}

async function decodedScreenshot(directory: string) {
  return sharp(path.join(directory, "browser", state + ".png")).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
}

// Claim the directory once. A second run must never overwrite an accepted baseline.
await mkdir(path.dirname(output), { recursive: true });
await mkdir(output);
const fingerprint = await comparisonFingerprint(state);
const inputs = await plateInputs(state);
const traceConfig = `tools/artwork/traces/${state.toLowerCase()}.ts`;
if (await Bun.file(traceConfig).exists()) inputs.set(traceConfig, await readFile(traceConfig));
for (const file of ["tools/artwork/font-selections.ts", "tools/artwork/profiles/index.tsx", "tools/artwork/references.ts"]) {
  inputs.set(file, await readFile(file));
}
for (const [file, bytes] of inputs) {
  const target = path.join(output, "source", file);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, bytes);
}

await run("prepare-plate-reference", `--state=${state}`, `--output-dir=${output}`);
const reference = path.join(output, crop);
if (baseline && !(await readFile(reference)).equals(await readFile(path.join(baseline, crop)))) {
  throw new Error("Reference changed. Recreate both snapshots with the same scoring crop.");
}
await run("compare-plate", `--state=${state}`, `--reference=${reference}`, `--output-dir=${output}`);
await run("audit-plates", `--states=${state}`, `--output-dir=${output}`, "--include-outlines",
  ...(baseline ? [`--baseline=${baseline}`] : []));

let browserIdentical: boolean | undefined;
if (browser) {
  await run("capture-plates", `--states=${state}`, `--output-dir=${path.join(output, "browser")}`,
    ...(values.plate ? [`--plate=${values.plate}`] : []),
    ...(values.url ? [`--url=${values.url}`] : []));
  if (baseline) {
    const [before, after] = await Promise.all([decodedScreenshot(baseline), decodedScreenshot(output)]);
    browserIdentical = before.info.width === after.info.width && before.info.height === after.info.height
      && before.data.equals(after.data);
    console.log(`Decoded browser captures match: ${browserIdentical}`);
  }
}
if (fingerprint !== await comparisonFingerprint(state)) throw new Error("Plate inputs changed during capture. Repeat in a fresh directory.");
await writeFile(path.join(output, "evidence.json"), JSON.stringify({
  state, fingerprint, baseline, browser, browserIdentical, inputs: [...inputs.keys()],
}, null, 2) + "\n");
if (baseline) {
  await run("compare-plate:check", `--baseline=${path.join(baseline, report)}`, `--candidate=${path.join(output, report)}`);
  if (values["require-identical"]) {
    const audit = await Bun.file(path.join(output, "audit.json")).json();
    if (audit.results[0].differences.some((d: { changedPixels: number }) => d.changedPixels) || browserIdentical === false) {
      throw new Error("Expected identical outlined artwork and any captured browser pixels.");
    }
  }
}
console.log(`Evidence saved to ${output}`);
