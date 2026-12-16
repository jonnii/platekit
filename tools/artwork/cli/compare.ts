import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { parseArgs } from "node:util";
import { prepareComparison, type RegionMetric } from "../comparison/compare.tsx";
import { PLATE_PROFILES } from "../profiles";

function formatMetric(name: string, metric?: RegionMetric) {
  if (!metric || metric.totalPixels === 0) {
    // Empty mask — e.g. a feature that sits entirely inside a text region in
    // artwork-only mode. 0% here would read as a total failure; it's "no data".
    console.log(`\n=== ${name} ===`);
    console.log("  (mask empty — not scored)");
    return;
  }
  console.log(`\n=== ${name} ===`);
  console.log(`  Pixels:      ${metric.totalPixels.toLocaleString()}`);
  console.log(`  Mismatched:  ${metric.mismatchedPixels.toLocaleString()}`);
  console.log(`  Similarity:  ${metric.similarityPct.toFixed(2)}%`);
  console.log(`  Diff:        ${metric.diffPct.toFixed(2)}%`);
}

async function main() {
  const { values } = parseArgs({
    args: process.argv.slice(2),
    options: {
      state: { type: "string", default: "NY" },
      reference: { type: "string" },
      plate: { type: "string" },
      threshold: { type: "string" },
      "output-dir": { type: "string", default: "/tmp" },
      "no-align": { type: "boolean" },
      "no-calibrate": { type: "boolean" },
      "with-text": { type: "boolean" },
      "scores-only": { type: "boolean" },
    },
  });
  const state = values.state.toUpperCase();
  const profile = PLATE_PROFILES[state];
  if (!profile) throw new Error(`Unknown --state=${state}. Known: ${Object.keys(PLATE_PROFILES).join(", ")}`);
  const directory = path.resolve(values["output-dir"]);
  const reference = values.reference ?? `/tmp/${profile.slug}-reference.jpg`;
  const compare = await prepareComparison(state, reference);
  const report = await compare({
    imageDirectory: values["scores-only"] ? undefined : directory,
    plateText: values.plate,
    threshold: values.threshold === undefined ? undefined : Number(values.threshold),
    align: !values["no-align"],
    calibrate: values["no-calibrate"] ? false : undefined,
    withText: values["with-text"],
    log: console.log,
  });
  const { metrics, topDiffBlobs = [] } = report;
  formatMetric("Full Plate", metrics.full);
  formatMetric("All scored artwork (including eligible outlines)", metrics.structural);
  formatMetric(`Top Band (y=0..${profile.topEnd})`, metrics.topBand);
  formatMetric("Top Stripes (feature mask)", metrics.topFeatures.stripes);
  formatMetric("Top Wordmark (feature mask)", metrics.topFeatures.wordmark);
  formatMetric("Top Frame/Bolts (feature mask)", metrics.topFeatures.frameAndBolts);
  formatMetric(`Bottom Band (y=${profile.bottomStart}..${report.settings.height})`, metrics.bottomBand);
  formatMetric(`Scenic Core (y=${profile.scenicCore.y0}..${profile.scenicCore.y1})`, metrics.scenicCore);
  formatMetric("Top Stripe Zone", metrics.stripeZone);

  console.log("\n=== Additional Metrics ===");
  console.log(`  Structural SSIM:  ${metrics.structuralSsim.toFixed(4)}`);
  console.log(`  Scenic SSIM:      ${metrics.scenicSsim.toFixed(4)}`);
  console.log(`  Scenic Edge F1:   ${metrics.scenicEdgeF1.f1.toFixed(4)} (P=${metrics.scenicEdgeF1.precision.toFixed(4)}, R=${metrics.scenicEdgeF1.recall.toFixed(4)})`);

  console.log(`\n=== Bottom Columns (Diff%) ===`);
  for (const region of metrics.bottomColumns) {
    console.log(`  ${region.label.padEnd(13)} ${region.diffPct.toFixed(2).padStart(7)}%`);
  }

  if (topDiffBlobs.length > 0) {
    console.log("\n=== Largest Diff Blobs (structural mask) ===");
    for (const [index, blob] of topDiffBlobs.entries()) {
      console.log(
        `  #${String(index + 1).padStart(2, "0")} area=${blob.area
          .toString()
          .padStart(6)} bbox=(${blob.minX},${blob.minY})..(${blob.maxX},${blob.maxY}) region=${blob.region}`
      );
    }
  }

  const reportJson = path.join(directory, `${profile.slug}-report.json`);
  await mkdir(directory, { recursive: true });
  const outputs = { ...report.outputs, reportJson };
  await writeFile(reportJson, JSON.stringify({ ...report, outputs }, null, 2) + "\n");
  console.log("\nOutputs:");
  for (const file of Object.values(outputs)) console.log(`  ${file}`);
}

const TIMEOUT_MS = 120_000;
const timeout = setTimeout(() => {
  console.error(`\nTimed out after ${TIMEOUT_MS / 1000}s`);
  process.exit(2);
}, TIMEOUT_MS);

main()
  .then(() => {
    clearTimeout(timeout);
    process.exit(0);
  })
  .catch((err) => {
    clearTimeout(timeout);
    console.error("Error:", err);
    process.exit(1);
  });
