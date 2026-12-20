/** Refresh the development dashboard's scores; keep failures visible and unranked. */
import { execFile, fork, type ChildProcess } from "node:child_process";
import { mkdir, mkdtemp, readFile, rename, rm, writeFile } from "node:fs/promises";
import { cpus, tmpdir } from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { originalReference } from "../reference-assets.ts";
import { inputReader } from "../plate-inputs.ts";
import { referencePath } from "../paths.ts";
import type { ComparisonJob, ComparisonResult } from "./worker.ts";
import { PLATE_REFERENCES, type PlateReference } from "../references.ts";
import { SCORED_STATES, comparisonDirectory, comparisonFingerprint, comparisonReportPath } from "./store.ts";
import { comparisonReportSchema, type ComparisonEntry, type ComparisonReport } from "./data.ts";

const run = promisify(execFile);

/** Spawn only on a cache miss. Each process handles one comparison at a time. */
class ComparisonWorker {
  private child?: ChildProcess;

  close() {
    this.child?.kill();
    this.child = undefined;
  }

  async score(job: ComparisonJob) {
    if (!this.child?.connected) {
      this.child = fork(path.join(import.meta.dir, "worker.ts"), [], { execArgv: [] });
    }
    const child = this.child;
    const result = await new Promise<ComparisonResult>((resolve, reject) => {
      const timer = setTimeout(() => fail(new Error("Comparison timed out after 120s")), 120_000);
      const cleanup = () => {
        clearTimeout(timer);
        child.off("message", done);
        child.off("error", fail);
        child.off("exit", exited);
      };
      const done = (message: ComparisonResult) => {
        cleanup();
        resolve(message);
      };
      const fail = (error: Error) => {
        cleanup();
        this.close();
        reject(error);
      };
      const exited = () => fail(new Error("Comparison worker exited unexpectedly"));
      child.once("message", done);
      child.once("error", fail);
      child.once("exit", exited);
      try {
        child.send(job);
      } catch (error) {
        fail(error instanceof Error ? error : new Error(String(error)));
      }
    });
    if ("error" in result) throw new Error(result.error);
    return result.scores;
  }
}

async function measure(reference: PlateReference, worker: ComparisonWorker) {
  const { state } = reference;
  const preserved = originalReference(reference);
  if (preserved) {
    return worker.score({ state, referencePath: referencePath(preserved.src), sha256: preserved.sha256 });
  }

  // A new profile may still need to crop its source photo.
  const directory = await mkdtemp(path.join(tmpdir(), `platekit-${state}-`));
  try {
    await run(process.execPath, ["run", "tools/artwork/cli/prepare-reference.ts", `--state=${state}`, `--output-dir=${directory}`],
      { timeout: 120_000 });
    return await worker.score({ state, referencePath: path.join(directory, `${state.toLowerCase()}-plate-reference.jpg`) });
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
}

async function compareState(
  state: string, worker: ComparisonWorker, previous?: ComparisonEntry, initial?: PromiseSettledResult<string>,
): Promise<ComparisonEntry> {
  const reference = PLATE_REFERENCES.find((ref) => ref.state === state);
  if (!reference) {
    console.log(`${state}: reference needed`);
    return { state, status: "missing-reference", message: "Add a reference and comparison profile." };
  }
  if (initial?.status === "rejected") throw initial.reason;
  const fingerprint = initial?.value ?? await comparisonFingerprint(state);
  // The fingerprint covers the plate, the scoring scripts and the reference, so a match means nothing to redo.
  if (previous?.status === "ready" && previous.fingerprint === fingerprint) {
    console.log(`${state}: unchanged`);
    return previous;
  }
  const scores = await measure(reference, worker);
  if (fingerprint !== await comparisonFingerprint(state)) throw new Error("Plate inputs changed during comparison. Refresh again.");
  console.log(`${state}: ${scores.agreement.pixelAgreement == null ? "unranked" : scores.agreement.pixelAgreement.toFixed(1) + "%"} feature pixel agreement; ${scores.weakestRegion}`);
  return { state, status: "ready", fingerprint, scores };
}

/** Bound CPU/memory use while keeping results in registry order, regardless of completion order. */
export async function compareStates(
  states: readonly string[],
  compare: (state: string, worker: ComparisonWorker, index: number) => Promise<ComparisonEntry> = (state, worker) => compareState(state, worker),
  limit = Math.max(2, cpus().length - 2),
): Promise<ComparisonEntry[]> {
  const entries = Array.from<ComparisonEntry>({ length: states.length });
  let next = 0;
  const worker = async () => {
    const client = new ComparisonWorker();
    while (next < states.length) {
      const index = next++;
      const state = states[index];
      try {
        entries[index] = await compare(state, client, index);
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        entries[index] = { state, status: "error", message: message.slice(0, 1200) };
        console.error(`${state}: ${message}`);
      }
    }
    client.close();
  };
  await Promise.all(Array.from({ length: Math.min(limit, states.length) }, worker));
  return entries;
}

async function loadPrevious(): Promise<Map<string, ComparisonEntry>> {
  try {
    const report = comparisonReportSchema.parse(JSON.parse(await readFile(comparisonReportPath, "utf8")));
    return new Map(report.entries.map((entry) => [entry.state, entry]));
  } catch {
    return new Map();
  }
}

let writes = Promise.resolve();
/** Publish what is finished so far, so the dashboard can show results as they land. */
function save(entries: ComparisonEntry[]): Promise<void> {
  const report: ComparisonReport = { version: 2, generatedAt: new Date().toISOString(), entries };
  writes = writes.then(async () => {
    const temporary = `${comparisonReportPath}.${process.pid}.tmp`;
    await writeFile(temporary, `${JSON.stringify(report, null, 2)}\n`);
    await rename(temporary, comparisonReportPath);
  });
  return writes;
}

export async function main() {
  await mkdir(comparisonDirectory, { recursive: true });
  const previous = await loadPrevious();
  const done = new Map<string, ComparisonEntry>();
  // A worker imports all components at startup. Pin inputs before the first
  // import so edits mid-batch cannot give an old render a new fingerprint.
  const reader = inputReader();
  const inputs = await Promise.allSettled(SCORED_STATES.map(state => comparisonFingerprint(state, undefined, reader)));
  let lastSave = -Infinity;
  const entries = await compareStates(SCORED_STATES, async (state, worker, index) => {
    const entry = await compareState(state, worker, previous.get(state), inputs[index]);
    done.set(state, entry);
    // The dashboard polls every two seconds. Publish progress at most twice a
    // second and always flush the complete ordered result below.
    if (entry !== previous.get(state) && performance.now() - lastSave >= 500) {
      lastSave = performance.now();
      await save(SCORED_STATES.flatMap((s) => done.get(s) ?? previous.get(s) ?? []));
    }
    return entry;
  });
  await save(entries);
  console.log(`Updated ${comparisonReportPath}`);
}
