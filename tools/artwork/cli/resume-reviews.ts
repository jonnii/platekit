import { readFile } from "node:fs/promises";
import path from "node:path";
import { parseArgs } from "node:util";
import { browserReviewSchema } from "../comparison/data.ts";
import { comparisonFingerprint, reviewDirectory, reviewFingerprint } from "../comparison/store.ts";
import { COMPARISON_WIDTHS } from "../config.ts";
import { inputReader } from "../plate-inputs.ts";
import { PLATE_REFERENCES } from "../references.ts";

const references = new Map(PLATE_REFERENCES.map(ref => [ref.state, ref.serial]));

export function selectReviews(states?: string) {
  const keys = states === undefined ? [...references.keys()] : states.toUpperCase().split(",").map(k => k.trim());
  for (const key of keys) if (!references.has(key)) throw new Error("Unknown artwork key: " + key);
  return [...new Set(keys)];
}

// Browser review can be current even before compare-plates has published a score.
export async function hasReview(base: string, fingerprint: string, serial: string) {
  try {
    const json = async (suffix: string) => JSON.parse(await readFile(base + suffix, "utf8"));
    const review = browserReviewSchema.parse(await json(".json"));
    if (review.fingerprint !== fingerprint || review.serial !== serial ||
      review.sizes.map(s => s.width).join() !== COMPARISON_WIDTHS.join()) return false;
    const [header, fonts, texts] = await Promise.all([
      Bun.file(base + ".png").slice(0, 8).arrayBuffer(), json("-fonts.json"), json("-text.json"),
    ]);
    return Buffer.from(header).toString("hex") === "89504e470d0a1a0a" &&
      Array.isArray(fonts) && Array.isArray(texts) && COMPARISON_WIDTHS.every(width => texts.some(t => t.width === width));
  } catch {
    return false;
  }
}

async function pending(keys: string[]) {
  // Share imports within this scan only. The post-capture recheck reads disk again.
  const reader = inputReader();
  const current = await Promise.all(keys.map(async key => {
    const fingerprint = await reviewFingerprint(await comparisonFingerprint(key, undefined, reader), reader);
    return hasReview(path.join(reviewDirectory, key), fingerprint, references.get(key)!);
  }));
  return keys.filter((_, index) => !current[index]);
}

export async function runLanes(keys: string[], jobs: number, run: (lane: string[]) => Promise<number>) {
  if (!Number.isInteger(jobs) || jobs < 1 || jobs > 8) throw new Error("Use --jobs=1 through 8.");
  const lanes = Array.from({ length: Math.min(keys.length, jobs) }, () => [] as string[]);
  keys.forEach((key, i) => lanes[i % lanes.length].push(key));
  const codes = await Promise.all(lanes.map(run));
  return codes.every(code => code === 0);
}

async function main() {
  const { values } = parseArgs({ args: process.argv.slice(2), options: {
    states: { type: "string" }, jobs: { type: "string", default: "2" },
    url: { type: "string" }, chrome: { type: "string" }, "dry-run": { type: "boolean" },
  } });
  const keys = selectReviews(values.states);
  const todo = await pending(keys);
  console.log(`${keys.length - todo.length} current, ${todo.length} pending.`);
  if (!todo.length) return;
  if (values["dry-run"]) return console.log(todo.join(","));
  const args = [values.url && "--url=" + values.url, values.chrome && "--chrome=" + values.chrome].filter(Boolean) as string[];
  const ok = await runLanes(todo, Number(values.jobs), lane => Bun.spawn([
    process.execPath, "run", "review-plates", "--states=" + lane.join(","), ...args,
  ], { stdout: "inherit", stderr: "inherit" }).exited);
  // Recheck even the skipped plates. Shared artwork can change during a long run.
  const remaining = await pending(keys);
  if (remaining.length || !ok) {
    throw new Error(`Review interrupted. Rerun the same command to resume. Pending (${remaining.length}): ${remaining.join(",")}`);
  }
  console.log(`All ${keys.length} browser reviews are current.`);
}

if (import.meta.main) await main();
