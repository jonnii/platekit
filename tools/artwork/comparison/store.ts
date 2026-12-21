import { inputReader, plateInputs } from "../plate-inputs.ts";
import { referencePath } from "../paths.ts";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { PLATE_METADATA, ARTWORK_KEYS, type ArtworkKey } from "../metadata.ts";
import { browserReviewSchema, comparisonReportSchema, rankComparisons, type ComparisonReport, type ComparisonRow } from "./data.ts";
import { PLATE_REFERENCES, SPEC_SCORED_STATES } from "../references.ts";
import { originalReference } from "../reference-assets.ts";

export const comparisonDirectory = path.join(process.cwd(), ".plate-comparisons");
export const comparisonReportPath = path.join(comparisonDirectory, "latest.json");
export const reviewDirectory = path.join(comparisonDirectory, "browser");

export async function reviewFingerprint(fingerprint: string, reader = inputReader()) {
  const hash = createHash("sha256").update(fingerprint);
  for (const file of ["tools/artwork/comparison/browser.ts", "tools/artwork/cli/capture.ts", "workshop/src/ComparePage.tsx",
    "workshop/src/styles.css", "src/fonts.css", "src/LicensePlate.tsx"]) {
    hash.update(await reader.read(file));
  }
  return hash.digest("hex");
}

/** Every state the dashboard scores: bespoke components plus the spec-driven ones. */
export const SCORED_STATES: string[] = [...ARTWORK_KEYS, ...SPEC_SCORED_STATES];

/** The display name for a scored state. */
export function scoredStateName(state: string): string {
  return PLATE_METADATA[state as ArtworkKey]?.name ?? state;
}

export async function comparisonFingerprint(state: string, component?: Buffer, reader = inputReader()): Promise<string> {
  const artwork = await plateInputs(state as ArtworkKey, process.cwd(), component, reader);
  const files = [
    "tools/artwork/plate-inputs.ts",
    "tools/artwork/metadata.ts",
    "tools/artwork/config.ts",
    "tools/artwork/profiles/index.tsx",
    "tools/artwork/optional-features.ts",
    "tools/artwork/profiles/initial-states.ts",
    "tools/artwork/comparison/compare.tsx",
    "tools/artwork/comparison/raster.ts",
    "tools/artwork/comparison/masks.ts",
    "tools/artwork/comparison/agreement.ts",
    "tools/artwork/comparison/batch.ts",
    "tools/artwork/comparison/worker.ts",
    "tools/artwork/cli/prepare-reference.ts",
    "tools/artwork/comparison/data.ts",
    "tools/artwork/comparison/diagnostics.ts",
    "references/cleaned-references.json",
    "tools/artwork/comparison/store.ts",
    "tools/artwork/reference-assets.ts",
    "references/original-references.json",
  ];
  const contents = await Promise.all(files.map((file) => reader.read(file)));
  const hash = createHash("sha256");
  for (const [file, bytes] of artwork) hash.update(file).update("\0").update(bytes).update("\0");
  for (const content of contents) hash.update(content);
  const reference = PLATE_REFERENCES.find((ref) => ref.state === state);
  const original = reference && originalReference(reference);
  if (original) hash.update(await readFile(referencePath(original.src)));
  hash.update(JSON.stringify(reference) ?? "missing-reference");
  return hash.digest("hex");
}

export async function loadComparisons(selected?: string): Promise<{ generatedAt?: string; rows: ComparisonRow[] }> {
  let report: ComparisonReport | undefined;
  try {
    report = comparisonReportSchema.parse(JSON.parse(await readFile(comparisonReportPath, "utf8")));
  } catch {
    // Missing or incompatible cache: show the empty state, never fabricated scores.
  }
  const reader = inputReader();
  // Opening one design should only fingerprint that design and its imports.
  const states = selected === undefined ? SCORED_STATES : SCORED_STATES.filter(key => key === selected);
  const rows = await Promise.all(states.map(async (state): Promise<ComparisonRow> => {
    const reference = PLATE_REFERENCES.find(ref => ref.state === state);
    if (!reference) return { state, status: "missing-reference" };
    const entry = report?.entries.find((entry) => entry.state === state);
    if (!entry) return { state, status: "not-run" };
    if (entry.status === "ready" && entry.fingerprint !== await comparisonFingerprint(state, undefined, reader)) {
      return { ...entry, status: "stale" };
    }
    if (entry.status === "ready" && entry.fingerprint) {
      try {
        const browser = browserReviewSchema.parse(JSON.parse(await readFile(path.join(reviewDirectory, state + ".json"), "utf8")));
        if (browser.serial === reference.serial && browser.fingerprint === await reviewFingerprint(entry.fingerprint, reader)) {
          return { ...entry, browser };
        }
      } catch {
        // A missing or incomplete optional browser review cannot invalidate artwork measurements.
      }
    }
    return entry;
  }));
  return { generatedAt: report?.generatedAt, rows: rankComparisons(rows) };
}
