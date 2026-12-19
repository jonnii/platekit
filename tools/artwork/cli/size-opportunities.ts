/** Rank current artwork, then measure a reversible encoding in an isolated source tree. */
import { copyFile, cp, mkdir, mkdtemp, realpath, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { parseArgs } from "node:util";
import type { ComponentSize } from "../component-sizes.ts";
import { ARTWORK_KEYS, type ArtworkKey } from "../metadata.ts";
import { plateInputs } from "../plate-inputs.ts";
import { packTraceModule } from "../size/pack-trace.ts";
import type { metrics } from "../svg-metrics.ts";

const { values } = parseArgs({ args: process.argv.slice(2), options: {
  states: { type: "string" }, top: { type: "string" }, by: { type: "string", default: "bundle" },
  "output-dir": { type: "string" },
} });
const states = (values.states?.toUpperCase().split(",") ?? ARTWORK_KEYS) as ArtworkKey[];
if (new Set(states).size !== states.length || states.some(key => !ARTWORK_KEYS.includes(key))) {
  throw new Error("Expected distinct artwork keys in --states");
}
const top = values.top === "all" ? states.length : Number(values.top ?? (values.states ? states.length : 5));
if (!Number.isSafeInteger(top) || top < 1) throw new Error("--top must be a positive integer or all");
const by = values.by;
if (by !== "bundle" && by !== "svg") throw new Error("Use --by=bundle or --by=svg (gzip bytes)");

type Measurement = ReturnType<typeof metrics> & { bundle: ComponentSize };
type Row = { state: ArtworkKey; after: Measurement };

async function audit(cwd: string, keys: ArtworkKey[], directory: string, baseline?: string): Promise<Row[]> {
  const child = Bun.spawn([process.execPath, "tools/artwork/cli/audit.ts", "--include-outlines",
    `--states=${keys.join(",")}`, `--output-dir=${directory}`,
    ...(baseline ? [`--baseline=${baseline}`, "--require-identical"] : [])],
  { cwd, stdout: "ignore", stderr: "inherit" });
  if (await child.exited !== 0) throw new Error(`Audit failed in ${directory}`);
  return (await Bun.file(path.join(directory, "audit.json")).json()).results;
}

async function trial(root: string, output: string) {
  // Both builds and renders use the same snapshot, including uncommitted changes.
  for (const dir of ["src", "tools/artwork"]) await cp(dir, path.join(root, dir), { recursive: true, dereference: true });
  await symlink(path.resolve("node_modules"), path.join(root, "node_modules"), "junction");
  const before = path.join(output, "before"), after = path.join(output, "after");
  const ranking = await audit(root, states, before);
  const size = ({ after }: Row) => (by === "bundle" ? after.bundle : after).gzipBytes;
  ranking.sort((a, b) => size(b) - size(a) || a.state.localeCompare(b.state));
  const selected = ranking.slice(0, top);
  const traces = new Map<string, { names: string[]; source: string }>();
  const inputs = new Map<ArtworkKey, string[]>();
  for (const { state } of selected) {
    const files = await plateInputs(state, root);
    const names: string[] = [];
    for (const [file, bytes] of files) {
      if (path.dirname(file) !== path.join("src", "internal", "traces")) continue;
      if (!traces.has(file)) {
        const packed = packTraceModule(bytes.toString());
        if (!packed) continue;
        traces.set(file, packed);
      }
      names.push(...traces.get(file)!.names);
    }
    inputs.set(state, names);
  }
  if (traces.size) {
    for (const [file, packed] of traces) await writeFile(path.join(root, file), packed.source);
    const decoder = "src/internal/traces/decode-trace.ts";
    await copyFile(path.join(root, "tools/artwork/size/decode-trace.ts"), path.join(root, decoder));
    if (values["output-dir"]) {
      for (const file of [...traces.keys(), decoder]) {
        const target = path.join(output, "trial", file);
        await mkdir(path.dirname(target), { recursive: true });
        await copyFile(path.join(root, file), target);
      }
    }
  }
  const candidates = await audit(root, selected.map(row => row.state), after, before);
  const results = [];
  for (const { state, after: original } of selected) {
    const candidate = candidates.find(row => row.state === state)!.after;
    const svg = (dir: string) => Bun.file(path.join(dir, state + ".svg")).text();
    if (await svg(before) !== await svg(after)) throw new Error(`${state} SVG markup changed`);
    const saved = original.bundle.gzipBytes - candidate.bundle.gzipBytes;
    const paths = inputs.get(state)!;
    results.push({ state, before: original, after: candidate, paths, identicalSvg: true,
      savedGzipBytes: saved, status: !paths.length ? "no eligible traces" : saved > 0 ? "smaller" : "no saving" });
  }
  console.log(`Top ${results.length} of ${ranking.length} by gzipped ${by} size. All trial SVGs are byte-identical.`);
  console.log("Trial JS includes the cost of decoding generated paths at module load. Sizes are standalone bytes.");
  console.table(results.map(row => ({
    state: row.state, "JS gzip": row.before.bundle.gzipBytes, "trial gzip": row.after.bundle.gzipBytes,
    "saved B": row.savedGzipBytes, "saved %": (100 * row.savedGzipBytes / row.before.bundle.gzipBytes).toFixed(1),
    "SVG gzip": row.before.gzipBytes, "packed exports": row.paths.length, result: row.status,
  })));
  if (values["output-dir"]) {
    const report = { by, ranking: ranking.map(row => row.state), results };
    await writeFile(path.join(output, "opportunities.json"), JSON.stringify(report, null, 2) + "\n");
    console.log(`Saved snapshots and results in ${output}`);
  }
}

const root = await mkdtemp(path.join(tmpdir(), "platekit-size-"));
try {
  const output = values["output-dir"] ? path.resolve(values["output-dir"]) : root;
  if (output !== root) await mkdir(output);
  await trial(await realpath(root), output);
} finally {
  await rm(root, { recursive: true, force: true });
}
