import { expect, it } from "bun:test";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { decodeTrace } from "../../tools/artwork/size/decode-trace.ts";
import { packTrace, packTraceModule } from "../../tools/artwork/size/pack-trace.ts";

it("reconstructs absolute control points, implicit pairs and subpaths exactly", () => {
  for (const source of [
    "M999.9 20.1C0 0 0.1 10 1.4 10L1.4 10 1 5M999 0",
    "M0 0L1.5 1.6 3 0 0 0 214748364.7 0 0 0",
  ]) {
    const packed = packTrace(source)!;
    expect(packed.length).toBeLessThan(source.length);
    expect(decodeTrace(packed)).toBe(source);
  }
});

it("skips noncanonical, unsupported and unsafe input without changing it", () => {
  for (const suffix of ["Z", "l10 1", "M-1 10", "L0.01 2", "L0.0 2", "L1 2 3", "C1 2", "L214748364.8 0"]) {
    expect(packTrace("M500 123.1L123 120 121 105" + suffix)).toBeUndefined();
  }
  expect(packTraceModule('export const DRAWING: string = "M100 101L102 103";')).toBeUndefined();
});

async function run(...args: string[]) {
  const proc = Bun.spawn([process.execPath, "run", "size-opportunities", ...args], { stdout: "ignore", stderr: "pipe" });
  const [code, error] = await Promise.all([proc.exited, new Response(proc.stderr).text()]);
  return { code, error };
}

it("ranks designs, measures a real trial, preserves all exports and never overwrites a snapshot", async () => {
  const dir = await mkdtemp(path.join(tmpdir(), "platekit-trial-test-"));
  const output = path.join(dir, "results");
  const file = "src/internal/traces/oh.ts";
  const source = await readFile(file);
  try {
    const args = ["--states=SD,OH,NY-EMPIRE-GOLD", "--by=svg", "--top=2", "--output-dir=" + output];
    const result = await run(...args);
    expect(result.code, result.error).toBe(0);
    const report = await Bun.file(path.join(output, "opportunities.json")).json();
    expect(report.ranking).toHaveLength(3);
    expect(report.results).toHaveLength(2);
    const [first, second] = report.results;
    expect(first.before.gzipBytes).toBeGreaterThanOrEqual(second.before.gzipBytes);
    expect(first.state).toBe("OH");
    expect(first.savedGzipBytes).toBe(first.before.bundle.gzipBytes - first.after.bundle.gzipBytes);
    expect(first.savedGzipBytes).toBeGreaterThan(0);
    expect(first.paths.length).toBeGreaterThan(0);
    expect(await readFile(path.join(output, "before/OH.svg"))).toEqual(await readFile(path.join(output, "after/OH.svg")));
    expect({ ...await import(path.join(output, "trial", file)) }).toEqual({ ...await import(path.resolve(file)) });
    expect(await readFile(file)).toEqual(source);
    expect((await run(...args)).code).not.toBe(0);
    expect(await Bun.file(path.join(output, "opportunities.json")).json()).toEqual(report);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
}, 20000);

it("rejects invalid selections before making a trial", async () => {
  for (const arg of ["--states=XY", "--states=oh,OH", "--top=0", "--by=source"]) {
    expect((await run(arg)).code).not.toBe(0);
  }
});
