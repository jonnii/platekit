/** Rank current artwork, then measure a reversible encoding in an isolated source tree. */
import { copyFile, cp, mkdir, mkdtemp, readdir, realpath, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { parseArgs } from "node:util";
import type { ComponentSize } from "../component-sizes.ts";
import { ARTWORK_KEYS, type ArtworkKey } from "../metadata.ts";
import { plateInputs } from "../plate-inputs.ts";
import { packTraceModule, unpackTraceModule } from "../size/pack-trace.ts";
import type { metrics } from "../svg-metrics.ts";

const { values } = parseArgs({ args: process.argv.slice(2), options: {
  states: { type: "string" }, top: { type: "string" }, by: { type: "string", default: "bundle" },
  "output-dir": { type: "string" }, "from-unpacked": { type: "boolean", default: false },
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
  const traceDir = path.join("src", "internal", "traces");
  const existing = new Set<string>();
  for (const name of await readdir(path.join(root, traceDir))) {
    if (!name.endsWith(".ts")) continue;
    const file = path.join(traceDir, name);
    const target = path.join(root, file);
    const plain = unpackTraceModule(await Bun.file(target).text());
    if (!plain) continue;
    if (values["from-unpacked"]) await writeFile(target, plain);
    else existing.add(file);
  }
  const before = path.join(output, "before"), after = path.join(output, "after");
  const ranking = await audit(root, states, before);
  const size = ({ after }: Row) => (by === "bundle" ? after.bundle : after).gzipBytes;
  ranking.sort((a, b) => size(b) - size(a) || a.state.localeCompare(b.state));
  const selected = ranking.slice(0, top);
  const traces = new Map<string, { names: string[]; source: string }>();
  const inputs = new Map<ArtworkKey, string[]>();
  const packedStates = new Set<ArtworkKey>();
  for (const { state } of selected) {
    const files = await plateInputs(state, root);
    const names: string[] = [];
    for (const [file, bytes] of files) {
      if (path.dirname(file) !== traceDir) continue;
      if (existing.has(file)) {
        packedStates.add(state);
        continue;
      }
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
    if (values["output-dir"]) {
      for (const file of [...traces.keys(), path.join(traceDir, "decode-trace.ts")]) {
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
    const status = paths.length ? (saved > 0 ? "smaller" : "no saving")
      : packedStates.has(state) ? "already packed" : "no eligible traces";
    results.push({ state, before: original, after: candidate, paths, identicalSvg: true, savedGzipBytes: saved, status });
  }
  console.log(`Top ${results.length} of ${ranking.length} by gzipped ${by} size. All trial SVGs are byte-identical.`);
  if (values["from-unpacked"]) console.log("Baseline uses reconstructed plain traces. Savings include existing optimizations.");
  console.log("Standalone JS sizes include the on-demand decoder.");
  console.table(results.map(row => ({
    state: row.state, "JS gzip": row.before.bundle.gzipBytes, "trial gzip": row.after.bundle.gzipBytes,
    "saved B": row.savedGzipBytes, "saved %": (100 * row.savedGzipBytes / row.before.bundle.gzipBytes).toFixed(1),
    "SVG gzip": row.before.gzipBytes, "packed exports": row.paths.length, result: row.status,
  })));
  if (values["output-dir"]) {
    const report = { by, fromUnpacked: values["from-unpacked"], ranking: ranking.map(row => row.state), results };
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
