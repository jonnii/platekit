import { execFile } from "node:child_process";
import { availableParallelism } from "node:os";
import { promisify } from "node:util";
import { createElement } from "react";
import { prepareComparison } from "../comparison/compare";
import { referencePath } from "../paths";
import { PLATE_PROFILES } from "../profiles";
import { originalReference } from "../reference-assets";
import { PLATE_REFERENCES } from "../references";

export type Report = Awaited<ReturnType<Awaited<ReturnType<typeof prepareComparison>>>>;
const run = promisify(execFile);

export async function prepareSweep(state: string) {
  const ref = PLATE_REFERENCES.find(item => item.state === state);
  const original = ref && originalReference(ref);
  if (!original) throw new Error(`Missing pinned ${state} original`);
  return prepareComparison(state, referencePath(original.src), original.sha256);
}

export async function variantRenderer(state: string, file: string) {
  const component = (await import(file)).default;
  return (plate: string) => createElement(component, { plate, state: PLATE_PROFILES[state].stateProp });
}

// A worker prepares the pinned crop once for its entire slice of the search.
// Keep Sharp and the imported candidate modules isolated in each Bun process.
if (import.meta.main) {
  const [state, ...files] = process.argv.slice(2);
  const compare = await prepareSweep(state);
  const reports = [];
  for (const file of files) reports.push(await compare({ render: await variantRenderer(state, file) }));
  process.stdout.write(JSON.stringify(reports));
}

/** Return reports in input order so equal-scoring candidates keep their original order. */
export async function evaluateVariants(state: string, files: string[]) {
  if (!files.length) return [];
  const workers = Math.min(4, Math.max(1, availableParallelism() - 1));
  const size = Math.ceil(files.length / workers);
  const jobs = [];
  for (let i = 0; i < files.length; i += size) {
    jobs.push(run(process.execPath, [import.meta.path, state, ...files.slice(i, i + size)],
      { timeout: 120_000, maxBuffer: 8 * 1024 * 1024 }));
  }
  const reports: Report[] = [];
  for (const result of await Promise.allSettled(jobs)) {
    if (result.status === "rejected") throw result.reason;
    reports.push(...JSON.parse(result.value.stdout));
  }
  if (reports.length !== files.length) throw new Error("Incomplete sweep results");
  return reports;
}
