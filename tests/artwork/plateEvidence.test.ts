import { afterEach, expect, it } from "bun:test";
import { createHash } from "node:crypto";
import { mkdir, mkdtemp, readFile, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { COMPARISON_WIDTHS } from "../../tools/artwork/config";
import { fetchSource, loadSources } from "../../tools/artwork/traces/source";

const directories: string[] = [];
async function temporaryDirectory() {
  const directory = await mkdtemp(path.join(tmpdir(), "platekit-test-"));
  directories.push(directory);
  return directory;
}

afterEach(async () => {
  for (const directory of directories.splice(0)) await rm(directory, { recursive: true, force: true });
});

async function cli(...args: string[]) {
  const child = Bun.spawn([process.execPath, "run", ...args], { stdout: "ignore", stderr: "pipe" });
  const [code, stderr] = await Promise.all([child.exited, new Response(child.stderr).text()]);
  return { code, stderr };
}

it("invalidates the dashboard for imported traces and shared helpers without touching the plate", async () => {
  const cwd = await temporaryDirectory();
  for (const name of ["tools", "references"]) await symlink(path.resolve(name), path.join(cwd, name), "dir");
  await mkdir(path.join(cwd, "src/plates"), { recursive: true });
  await writeFile(path.join(cwd, "src/plates/NewYorkPlate.tsx"), 'export { name } from "../helper.js"');
  const helper = path.join(cwd, "src/helper.ts");
  const trace = path.join(cwd, "src/trace.ts");
  await writeFile(helper, 'export { name } from "./trace.js"');
  await writeFile(trace, 'export const name = "NEW YORK"');
  const fingerprint = () => {
    const result = Bun.spawnSync([process.execPath, "-e",
      'import { comparisonFingerprint } from "./tools/artwork/comparison/store.ts"; console.log(await comparisonFingerprint("NY"))',
    ], { cwd });
    expect(result.exitCode).toBe(0);
    return result.stdout.toString();
  };
  const before = fingerprint();
  await writeFile(path.join(cwd, "src/unrelated.ts"), "export const unused = true");
  expect(fingerprint()).toBe(before);
  await writeFile(trace, 'export const name = "EW YORK"');
  const damaged = fingerprint();
  expect(damaged).not.toBe(before);
  await writeFile(helper, 'import { name as text } from "./trace.js"; export const name = text.trim()');
  expect(fingerprint()).not.toBe(damaged);
});

it("checks local trace bytes against the pinned digest", async () => {
  const directory = await temporaryDirectory();
  const file = path.join(directory, "local.jpg");
  const bytes = Buffer.from("source bytes");
  const [config] = await loadSources("NY");
  const pinned = { ...config, sha256: createHash("sha256").update(bytes).digest("hex") };
  await writeFile(file, bytes);
  expect(await fetchSource(pinned, file)).toEqual(bytes);
  await writeFile(file, "changed");
  await expect(fetchSource(pinned, file)).rejects.toThrow("Unexpected checksum");
});

it("checks fixed lettering and registration pixels in outlined mode and records bundle sizes", async () => {
  const root = await temporaryDirectory();
  const baseline = path.join(root, "before");
  const args = ["audit-plates", "--states=NY"];
  const initial = await cli(...args, `--output-dir=${baseline}`);
  expect(initial.code, initial.stderr).toBe(0);
  const file = path.join(baseline, "NY.svg");
  const svg = await readFile(file, "utf8");
  for (const kind of ["lettering", "registration"]) {
    const output = path.join(root, kind);
    const hidden = svg.replace(new RegExp(`(<g data-${kind}="[^"]*")`), '$1 opacity="0"');
    expect(hidden).not.toEqual(svg);
    await writeFile(file, hidden);
    const resultCode = await cli(...args, `--baseline=${baseline}`, `--output-dir=${output}`, "--include-outlines", "--require-identical");
    expect(resultCode.code, resultCode.stderr).toBe(1);
    const report = await Bun.file(path.join(output, "audit.json")).json();
    expect(report.mode).toBe("outlines");
    const [result] = report.results;
    expect(result.before.bundle).toEqual(result.after.bundle);
    expect(result.after.bundle.gzipBytes).toBeGreaterThan(0);
    expect(result.differences.map((d: { width: number }) => d.width)).toEqual([...COMPARISON_WIDTHS, 1000]);
    for (const difference of result.differences) expect(difference.changedPixels).toBeGreaterThan(0);
  }
  const geometry = await cli(...args, `--baseline=${baseline}`, `--output-dir=${root}/geometry`, "--require-identical");
  expect(geometry.code, geometry.stderr).toBe(0);
}, 20000);

it("isolates simultaneous snapshots of the same plate and refuses to overwrite them", async () => {
  const root = await temporaryDirectory();
  const capture = (name: string) => cli("plate-evidence", "--state=NY", "--no-browser", `--output-dir=${root}/${name}`);
  for (const result of await Promise.all([capture("one"), capture("two")])) expect(result.code, result.stderr).toBe(0);
  for (const name of ["one", "two"]) {
    const directory = path.join(root, name);
    const { settings } = await Bun.file(path.join(directory, "ny-plate-report.json")).json();
    expect(settings.referencePath).toBe(path.join(directory, "ny-plate-reference.jpg"));
    expect(await Bun.file(path.join(directory, "source/src/internal/traces/ny.ts")).exists()).toBe(true);
    expect(await Bun.file(path.join(directory, "audit.json")).exists()).toBe(true);
  }
  const duplicate = await capture("one");
  expect(duplicate.code).not.toBe(0);
  expect(duplicate.stderr).toContain("EEXIST");

  // A failed identity gate should leave all the independent artifacts for review.
  const svg = path.join(root, "one", "NY.svg");
  await writeFile(svg, (await readFile(svg, "utf8")).replace(/(<g data-lettering="[^"]*")/, '$1 opacity="0"'));
  const different = await cli("plate-evidence", "--state=NY", "--no-browser", "--require-identical",
    `--baseline=${root}/one`, `--output-dir=${root}/changed`);
  expect(different.code).not.toBe(0);
  expect(different.stderr).toContain("Expected identical outlined artwork");
  for (const file of ["audit.json", "evidence.json", "ny-plate-report.json"]) {
    expect(await Bun.file(path.join(root, "changed", file)).exists()).toBe(true);
  }
}, 30000);
