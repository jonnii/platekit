/** Run with Bun from the Platekit root. Snapshots never overwrite SVGs. */
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import sharp from "sharp";
import { PLATES, getPlateVariants, type PlateState } from "../../../src/registry.ts";
import { measureComponentSizes, type ComponentSize } from "../component-sizes.ts";
import { COMPARISON_WIDTHS } from "../config.ts";
import { ARTWORK_KEYS, PLATE_METADATA, artworkProps, type ArtworkKey } from "../metadata.ts";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { gzipSync } from "node:zlib";
import path from "node:path";

const args = process.argv.slice(2);
const option = (name: string) => args.find(arg => arg.startsWith(`--${name}=`))?.slice(name.length + 3);
const directory = option("output-dir");
if (!directory) throw new Error("Usage: bun run audit-plates --output-dir=/tmp/unique-snapshot [--states=IN,NH,MD] [--baseline=/tmp/original] [--include-outlines] [--require-identical]");
const output = path.resolve(directory);
const baseline = option("baseline") && path.resolve(option("baseline")!);
if (baseline === output) throw new Error("Baseline and output directories must differ.");
if (args.includes("--require-identical") && !baseline) throw new Error("--require-identical needs --baseline.");
const includeOutlines = args.includes("--include-outlines");
const states = (option("states")?.toUpperCase().split(",") ?? ARTWORK_KEYS) as ArtworkKey[];
if (new Set(states).size !== states.length || states.some(state => !ARTWORK_KEYS.includes(state))) throw new Error("Use distinct artwork keys from tools/artwork/metadata.ts.");
const widths = [...new Set([...COMPARISON_WIDTHS, 1000])];
await mkdir(output, { recursive: true });
const { sizes } = await measureComponentSizes(states);
const previousSizes = new Map<string, ComponentSize>();
if (baseline) {
  // Older snapshots and standalone SVGs have no recorded bundle size.
  const previous = Bun.file(path.join(baseline, "audit.json"));
  if (await previous.exists()) {
    for (const row of (await previous.json()).results) previousSizes.set(row.state, row.after.bundle);
  }
}
const metrics = (svg: string, bundle?: ComponentSize) => ({
  bundle,
  bytes: Buffer.byteLength(svg),
  gzipBytes: gzipSync(svg).length,
  elements: [...svg.matchAll(/<[a-zA-Z][\w:-]*\b/g)].length,
  paths: [...svg.matchAll(/<path\b/g)].length,
  pathCharacters: [...svg.matchAll(/\bd="([^"]*)"/g)].reduce((sum, match) => sum + match[1].length, 0),
});
async function raster(svg: string, width: number) {
  const outlined = svg.replace(/<text\b[\s\S]*?<\/text>/g, "");
  const input = includeOutlines ? outlined
    : outlined.replace(/<g data-(?:registration|lettering)="[^"]*"[^>]*><g [^>]*>[\s\S]*?<\/g><\/g>/g, "");
  return sharp(Buffer.from(input), { density: 200 })
    .resize(width, width / 2, { fit: "fill" }).ensureAlpha().raw().toBuffer();
}
const results = [];
let changed = false;
for (const state of states) {
  const design = artworkProps(state);
  const code = design.state as PlateState;
  const entry = PLATES[code];
  const component = getPlateVariants(code).find(item => item.id === design.variant)?.component ?? entry.component;
  const render = () => renderToStaticMarkup(createElement(component, { plate: PLATE_METADATA[state].sample, state: entry.name }));
  const html = render();
  // Warm standalone server renders. Keep noisy wall-clock timings out of gates.
  const renderMs = Array.from({ length: 7 }, () => {
    const start = performance.now();
    render();
    return performance.now() - start;
  }).sort((a, b) => a - b)[3];
  const svg = html.match(/<svg\b[\s\S]*?<\/svg>/)?.[0];
  if (!svg) throw new Error(`${state}: component did not render an SVG.`);
  const original = baseline ? await readFile(path.join(baseline, `${state}.svg`), "utf8") : undefined;
  // Exclusive writes prevent accidental destruction of a previous working baseline.
  await writeFile(path.join(output, `${state}.svg`), svg, { flag: "wx" });
  const differences = [];
  if (original) {
    // Samples must match; resource IDs can differ without affecting the artwork.
    if (original.match(/<title>(.*?)<\/title>/)?.[1] !== svg.match(/<title>(.*?)<\/title>/)?.[1]) {
      throw new Error(`${state}: sample/title changed; recreate a comparable baseline.`);
    }
    for (const width of widths) {
      const [before, after] = await Promise.all([raster(original, width), raster(svg, width)]);
      let changedPixels = 0, maximumChannelDelta = 0, totalDelta = 0;
      for (let i = 0; i < before.length; i += 4) {
        let pixelDelta = 0;
        for (let c = 0; c < 4; c++) {
          const delta = Math.abs(before[i + c] - after[i + c]);
          maximumChannelDelta = Math.max(maximumChannelDelta, delta);
          totalDelta += delta;
          pixelDelta += delta;
        }
        if (pixelDelta) changedPixels++;
      }
      if (changedPixels) changed = true;
      differences.push({ width, changedPixels, changedPercent: changedPixels / (before.length / 4) * 100,
        maximumChannelDelta, meanChannelDelta: totalDelta / before.length });
    }
  }
  const result = { state, before: original ? metrics(original, previousSizes.get(state)) : undefined, after: { ...metrics(svg, sizes[state]), renderMs }, differences };
  results.push(result);
  console.log(JSON.stringify(result));
}
await writeFile(path.join(output, "audit.json"), `${JSON.stringify({
  generatedAt: new Date().toISOString(), baseline, widths,
  mode: includeOutlines ? "outlines" : "artwork",
  excluded: includeOutlines ? ["live text"] : ["live text", "registration groups", "lettering groups"],
  rasterizer: { sharp: sharp.versions.sharp, vips: sharp.versions.vips, rsvg: sharp.versions.rsvg, density: 200, text: false },
  results,
}, null, 2)}\n`, { flag: "wx" });
if (changed && args.includes("--require-identical")) process.exitCode = 1;
