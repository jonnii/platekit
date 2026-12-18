/** Named, immutable working-tree snapshots, independent of Git history. */
import { readFile, writeFile, rename } from "node:fs/promises";
import path from "node:path";
import { parseArgs } from "node:util";
import { ARTWORK_STATES, PLATE_METADATA } from "../metadata";
import { comparisonFingerprint } from "../comparison/store";
import { scoresFromReport } from "../comparison/data";
import { failedGates } from "../comparison/regression";
import { history, sessionPath, validName, type Trial } from "../experiments/store";

const { positionals, values } = parseArgs({
  args: process.argv.slice(2), allowPositionals: true,
  options: {
    name: { type: "string" }, url: { type: "string" }, plate: { type: "string" },
    "no-browser": { type: "boolean" }, session: { type: "string" }, target: { type: "string" },
  },
});
const [action, code, choice] = positionals;
const state = ARTWORK_STATES.find(item => item === code?.toUpperCase());
if (!state || !["start", "try", "compare", "accept", "sweep"].includes(action) ||
    positionals.length !== (action === "accept" ? 3 : 2)) {
  throw new Error("Usage: bun run experiment start GA | try GA --name=trial | compare GA | accept GA trial | sweep GA");
}
if (action !== "start" && values.plate || action === "start" && values.session) {
  throw new Error("Set --plate only at start. Use --session only for an existing experiment.");
}

const previous = await history(state, values.session);
if (action !== "start" && !previous.session) throw new Error(`Run bun run experiment start ${state} first.`);
const session = action === "start" ? String(Date.now()) : previous.session!;
const dir = sessionPath(state, session);
const component = path.join("src/plates", PLATE_METADATA[state].file);
const report = (name: string) => Bun.file(path.join(dir, name, state.toLowerCase() + "-plate-report.json")).json();
const referenceSerial: Record<string, string> = {
  GA: "ANYTEXT", NY: "ABC1234", SC: "999AAA", IL: "DC20314", MD: "7DC0657", CO: "DIAJ37",
};

if (action === "start" || action === "try") {
  const start = action === "start";
  const name = start ? "baseline" : values.name;
  if (!name || !validName(name) || (!start && name === "baseline")) throw new Error("Supply a new --name with 1–48 lowercase letters, digits or hyphens");
  const output = path.join(dir, name);
  const plate = start ? values.plate ?? referenceSerial[state] ?? PLATE_METADATA[state].sample : previous.trials[0].plate;
  if (!/^[A-Za-z0-9* -]{1,20}$/.test(plate)) throw new Error("Invalid sample registration");
  console.log(`Capturing ${state} / ${name} in ${output}`);
  const child = Bun.spawn([process.execPath, "run", "plate-evidence", `--state=${state}`, `--output-dir=${output}`,
    `--plate=${plate}`, ...(values.url ? [`--url=${values.url}`] : []), ...(values["no-browser"] ? ["--no-browser"] : [])],
    { stdout: "ignore", stderr: "inherit" });
  if (await child.exited !== 0) throw new Error("Snapshot incomplete. Inspect the directory and retry with a fresh name.");
  const { fingerprint, browser } = await Bun.file(path.join(output, "evidence.json")).json();
  const cost = (await Bun.file(path.join(output, "audit.json")).json()).results[0].after;
  const candidate = await report(name);
  const failures = start ? [] : failedGates(await report("baseline"), candidate);
  const trial: Trial = {
    name, captured: new Date().toISOString(), fingerprint, plate, browser, failures, cost,
    scores: scoresFromReport(candidate, state),
  };
  await writeFile(path.join(output, "trial.tmp"), JSON.stringify(trial, null, 2));
  await rename(path.join(output, "trial.tmp"), path.join(output, "trial.json"));
  if (failures.length) process.exitCode = 1;
}

if (action === "sweep") {
  if (state !== "GA") throw new Error("Parameter search currently supports Georgia only");
  const { sweep } = await import("../experiments/georgia");
  await sweep(dir, await report("baseline"), values.target ?? "motto");
} else {
  if (action === "accept") {
    const trial = previous.trials.find(item => item.name === choice);
    if (!trial || !validName(choice)) throw new Error("Unknown trial");
    if (!trial.browser || !previous.trials[0].browser) throw new Error("Acceptance requires browser evidence for baseline and candidate");
    if (trial.failures.length || failedGates(await report("baseline"), await report(choice)).length) {
      throw new Error("Resolve failed regression gates before accepting");
    }
    const bytes = await readFile(path.join(dir, choice, "source", component));
    if (await comparisonFingerprint(state, bytes) !== trial.fingerprint) {
      throw new Error("Dependencies, reference, engine or saved source changed. Re-capture before accepting.");
    }
    const current = await comparisonFingerprint(state);
    if (!previous.trials.some(item => item.fingerprint === current)) {
      throw new Error("Unsaved plate changes. Record them with experiment try before accepting another trial.");
    }
    if (current !== trial.fingerprint) await writeFile(component, bytes);
    if (await comparisonFingerprint(state) !== trial.fingerprint) throw new Error("Plate changed during acceptance");
    await writeFile(path.join(dir, "accepted.txt"), choice);
    console.log(`Accepted ${choice}. Working source matches the snapshot. No Git operations performed.`);
  }

  const { trials, accepted } = await history(state, session);
  const initial = trials[0].scores.agreement.pixelAgreement;
  console.table(trials.map(({ name, scores: { agreement: a }, cost, browser, failures }) => ({
    trial: name + (name === accepted ? " ✓" : ""), pixels: a.pixelAgreement?.toFixed(2) ?? "—",
    delta: a.pixelAgreement == null || initial == null ? "—" : (a.pixelAgreement - initial).toFixed(2),
    shape: a.shapeAgreement?.toFixed(2) ?? "—", color: a.colorAgreement?.toFixed(2) ?? "—",
    gzip: cost.bundle.gzipBytes, elements: cost.elements, renderMs: cost.renderMs.toFixed(2),
    browser, gates: failures.join(", ") || (name === "baseline" ? "—" : "pass"),
  })));
  console.log(`${values.url ?? "http://localhost:3002"}/experiments?state=${state}&session=${session}`);
}
