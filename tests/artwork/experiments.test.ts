import { expect, it } from "bun:test";
import { mkdir, mkdtemp, readFile, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import sharp from "sharp";
import { prepareComparison } from "../../tools/artwork/comparison/compare";
import { diagnose, sourceKind } from "../../tools/artwork/comparison/diagnostics";
import { failedGates } from "../../tools/artwork/comparison/regression";
import { scoresFromReport } from "../../tools/artwork/comparison/data";
import { variants } from "../../tools/artwork/experiments/georgia";
import { assetPath, sessionPath, validName } from "../../tools/artwork/experiments/store";

it("limits experiment reads to known states, sessions, trials and PNGs", () => {
  const session = "1797562017575";
  expect(assetPath("GA", session, "sky-1", "capture")).toEndWith("/GA/1797562017575/sky-1/browser/GA.png");
  expect(() => sessionPath("../GA", session)).toThrow();
  expect(() => sessionPath("GA", "../" + session)).toThrow();
  for (const name of ["", "a".repeat(49), "..", "a/b", "a.b", "/tmp", "a\\b"]) expect(validName(name)).toBe(false);
  for (const key of ["__proto__", "source", "../../foo"]) expect(() => assetPath("GA", session, "trial", key)).toThrow();
});

it("reports source and alignment caveats independently of scoring", () => {
  const agreement = { pixelAgreement: 70, shapeAgreement: 80, colorAgreement: 76, coveragePct: 53 };
  const white = { r: 242, g: 240, b: 239 };
  const aligned = { dx: 0, dy: 0, mae: 12 };
  expect(sourceKind("GA")).toBe("Retail sample");
  expect(diagnose("GA", aligned, agreement, 70, 0, 2, [], white).review).toBe("Reference");
  expect(sourceKind("AZ")).toBe("Plate photo");
  expect(sourceKind("WY")).toBe("Agency sample");
  expect(diagnose("NY", aligned, agreement, 70, 1, 0, [], white).review).toBe("Typography");
  const warning = diagnose("GA", { ...aligned, dx: 8 }, agreement, 61, 0, 2, [], { ...white, b: 165 });
  expect(warning.review).toBe("Reference");
  expect(warning.flags).toContain("Sensitive to alignment");
  expect(warning.flags).toContain("Check color cast in white patches");
  expect(warning.flags).toContain("Verify against issued design");
});

it("bounds searches to one labelled group and rejects ambiguous source", () => {
  const motto = '<Lettering run={GA_MOTTO} x={77} y={100} textLength={300} />';
  const name = '<Lettering run={GA_NAME} x={700} y={100} textLength={430} />';
  const { choices } = variants(motto + name, "motto");
  expect(new Set(choices.map(row => row.text)).size).toBe(35);
  expect(choices.every(row => row.text.endsWith(name) && row.text !== motto + name)).toBe(true);
  expect(variants(motto + name, "name").choices).toHaveLength(26);
  expect(() => variants(motto + motto, "motto")).toThrow();
  expect(() => variants(motto, "name")).toThrow();
});

it("can sweep both current Georgia traces without moving the other inscription", async () => {
  const text = await readFile("src/plates/GeorgiaPlate.tsx", "utf8");
  const { choices } = variants(text, "motto");
  expect(new Set(choices.map(row => row.text)).size).toBe(35);
  const names = variants(choices[0].text, "name").choices;
  expect(names).toHaveLength(26);
  const inscription = (source: string) => source.match(/<TracedLettering text="Peach State"[^>]*\/>/)?.[0];
  expect(inscription(choices[0].text)).toContain("transform=");
  expect(names.every(row => inscription(row.text) === inscription(choices[0].text))).toBe(true);
  expect(inscription(variants(choices[0].text, "motto").choices[0].text)?.match(/transform=/g)).toHaveLength(1);
});

it("keeps Georgia probes and the heatmap inside the scoring mask and reproduces unaligned agreement", async () => {
  const dir = await mkdtemp(path.join(tmpdir(), "plate-probes-"));
  try {
    const run = await prepareComparison("GA", "references/originals/ga.jpg");
    const full = await run({ imageDirectory: dir });
    const raw = await run({ align: false });
    expect(full.diagnostics.unaligned).toBe(raw.metrics.agreement.pixelAgreement);
    expect(full.diagnostics.windows).toHaveLength(6);
    expect(full.diagnostics.windows.every(w => w.pixels > 0)).toBe(true);
    const mask = await sharp(full.outputs!.scoringMask).ensureAlpha().raw().toBuffer();
    const heat = await sharp(full.outputs!.heatmap).ensureAlpha().raw().toBuffer();
    let leaks = 0, misses = 0;
    for (let i = 0; i < heat.length; i += 4) {
      if (heat[i + 3] === 0) continue;
      misses++;
      if (mask[i] === 35) leaks++;
    }
    expect(misses).toBeGreaterThan(0);
    expect(leaks).toBe(0);
    expect(failedGates(full, full)).toEqual([]);
    expect(() => failedGates(full, raw)).toThrow("differ");
    const bad = structuredClone(full);
    bad.metrics.agreement.pixelAgreement = 0;
    expect(failedGates(full, bad)).toContain("Feature pixel agreement");
  } finally { await rm(dir, { recursive: true, force: true }); }
}, 15000);

it("restores a recorded plate only from a captured working version with matching evidence", async () => {
  const root = await mkdtemp(path.join(tmpdir(), "plate-accept-"));
  try {
    for (const folder of ["tools", "references"]) await symlink(path.resolve(folder), path.join(root, folder), "dir");
    const file = "src/plates/GeorgiaPlate.tsx";
    const component = path.join(root, file);
    await mkdir(path.dirname(component), { recursive: true });
    const dir = path.join(root, ".platekit-dev/experiments/GA/1797562017575");
    const run = await prepareComparison("GA", "references/originals/ga.jpg");
    const report = await run();
    const command = (...args: string[]) => Bun.spawnSync([process.execPath, ...args], { cwd: root });
    const accept = (name: string) => command("tools/artwork/cli/experiment.ts", "accept", "GA", name);
    for (const name of ["baseline", "next"]) {
      const snapshot = path.join(dir, name);
      await mkdir(path.join(snapshot, "source/src/plates"), { recursive: true });
      const text = `export default "${name}"`;
      await writeFile(component, text);
      await writeFile(path.join(snapshot, "source", file), text);
      const fingerprint = command("-e", 'import {comparisonFingerprint} from "./tools/artwork/comparison/store";console.log(await comparisonFingerprint("GA"))');
      expect(fingerprint.exitCode).toBe(0);
      await writeFile(path.join(snapshot, "ga-plate-report.json"), JSON.stringify(report));
      await writeFile(path.join(snapshot, "trial.json"), JSON.stringify({
        captured: name, name, browser: true, fingerprint: fingerprint.stdout.toString().trim(), failures: [],
        scores: scoresFromReport(report, "GA"), cost: { bundle: { gzipBytes: 1 }, elements: 1, renderMs: 1 },
      }));
    }
    expect(accept("baseline").exitCode).toBe(0);
    expect(await readFile(component, "utf8")).toBe('export default "baseline"');
    await writeFile(component, "export default 42");
    expect(accept("next").stderr.toString()).toContain("Unsaved plate changes");
    expect(await readFile(component, "utf8")).toBe("export default 42");
    await writeFile(path.join(dir, "next/source", file), "export default 12");
    expect(accept("next").stderr.toString()).toContain("saved source changed");
    expect(await readFile(path.join(dir, "accepted.txt"), "utf8")).toBe("baseline");
  } finally { await rm(root, { recursive: true, force: true }); }
}, 15000);
