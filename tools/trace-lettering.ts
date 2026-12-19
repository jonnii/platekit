import { copyFile, mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import potrace from "potrace";
import sharp from "sharp";
import { components } from "./artwork/bitmap.ts";
import { fetchSource, loadSources, sourceImage } from "./artwork/traces/source.ts";
import { packTraceModule } from "./artwork/size/pack-trace.ts";
import { compactPathSyntax } from "./artwork/path-compaction.ts";

// Fixed lettering from checksum-pinned artwork in tools/artwork/traces/<artwork-key>.ts.
// Usage: bun run tools/trace-lettering.ts [--states=NY,NY-EMPIRE-GOLD,TX]
const only = process.argv.find((arg) => arg.startsWith("--states="))?.slice(9).toLowerCase().split(",");
const configs = (await readdir(new URL("./artwork/traces/", import.meta.url))).filter((file) => /^[a-z]{2}(-[a-z]+)*\.ts$/.test(file))
  .map((file) => file.slice(0, -3)).filter((state) => !only || only.includes(state));

const images = process.argv.filter(arg => arg.startsWith("--image=")).map(arg => arg.slice(8));
const output = process.argv.find(arg => arg.startsWith("--output-dir="))?.slice(13);
if (output === "") throw new Error("Supply a fresh output directory");
const override = process.argv.find(arg => arg.startsWith("--tolerance="))?.slice(12);
if (override !== undefined && !output) throw new Error("Use --output-dir to test a tolerance without replacing production paths");
if (only?.some(state => !configs.includes(state))) throw new Error("Unknown trace configuration");
if (images.length && (!only || configs.length !== 1)) throw new Error("--image requires a single --states=XX");
if (output) await mkdir(output);

for (const state of configs) {
  const sources = await loadSources(state);
  if (images.length && images.length !== sources.length) {
    throw new Error(`Supply one --image per source in config order (${sources.length} for ${state})`);
  }
  const exports = [];
  const layers = [];
  for (const [index, source] of sources.entries()) {
    const bytes = await fetchSource(source, images[index]);
    const { image, plate } = await sourceImage(source, bytes);
    const { data, info } = await sharp(image).flatten({ background: "#fff" }).removeAlpha().raw().toBuffer({ resolveWithObject: true });
    const toPlate = (px: number, py: number) => [(px - plate.x) * 1000 / plate.width, (py - plate.y) * 500 / plate.height] as const;
    const toImage = (x: number, y: number) => [Math.round(plate.x + x * plate.width / 1000), Math.round(plate.y + y * plate.height / 500)] as const;

    for (const { name, doc, box, ink, minArea = 8, minComponentArea = 0, smooth, tolerance = .2, previewFill = "#171717" } of source.traces) {
      const optTolerance = override === undefined ? tolerance : Number(override);
      if (!Number.isFinite(optTolerance) || optTolerance <= 0) throw new Error("Expected a positive curve tolerance");
      if (!/^#[a-f0-9]{6}$/i.test(previewFill)) throw new Error("Expected a six-digit preview color");
      const [left, top] = toImage(box.x0, box.y0), [right, bottom] = toImage(box.x1, box.y1);
      const width = right - left, height = bottom - top;
      const pixels = new Uint8Array(width * height);
      for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
        const i = ((top + y) * info.width + left + x) * info.channels;
        pixels[y * width + x] = Number(ink([data[i]!, data[i + 1]!, data[i + 2]!]));
      }
      // Neighbouring artwork that crosses the box edge (trees, landmarks, registration glyphs) is not this lettering.
      const parts = components({ pixels, width, height });
      const largest = Math.max(0, ...parts.map((c) => c.points.length));
      const scale = plate.width / 1000;
      const minimum = Math.max(largest * .002, minComponentArea * scale * scale);
      const kept = parts.filter((c) => c.x > 0 && c.y > 0 && c.x + c.width < width && c.y + c.height < height && c.points.length > minimum);
      if (!kept.length) throw new Error(`${state} ${name}: no ink inside its box`);
      const mask = Buffer.alloc(width * height, 255);
      for (const c of kept) for (const p of c.points) mask[p] = 0;
      // Speckle, smoothing and curve tolerances are in source pixels, so scale them with the source's resolution.
      let png = await sharp(mask, { raw: { width, height, channels: 1 } }).png().toBuffer();
      // sharp thresholds before blurring within one pipeline, so blur in its own pass; 128 keeps the edge where it was.
      if (smooth) png = await sharp(await sharp(png).blur(smooth * scale).png().toBuffer()).threshold(128).png().toBuffer();
      const svg = await new Promise<string>((resolve, reject) => potrace.trace(png, { turdSize: Math.round(minArea * scale * scale), alphaMax: 1, optCurve: true, optTolerance, threshold: 128 },
        (error: Error | null, output: string) => error ? reject(error) : resolve(output)));
      // potrace emits absolute coordinate pairs; map each into plate units.
      let index = 0, pending = 0;
      const mapped = svg.match(/ d="([^"]+)"/)![1]!.replace(/-?\d+(?:\.\d+)?/g, (n) => {
        if (index++ % 2 === 0) { pending = Number(n); return ""; }
        const [x, y] = toPlate(left + pending, top + Number(n));
        return `${x.toFixed(1)} ${y.toFixed(1)}`;
      });
      if (index % 2) throw new Error(`${state} ${name}: odd coordinate count`);
      const d = compactPathSyntax(mapped);
      console.log(`${state.toUpperCase()} ${name}: ${kept.length} components, ${d.length} bytes`);
      layers.push(`<path id="${name}" fill="${previewFill}" fill-rule="evenodd" d="${d}"/>`);
      // Both packed and plain paths expose the same lazy accessor.
      exports.push(`/** ${doc}. */\nexport const ${name}: () => string = () => ${JSON.stringify(d)};`);
    }
  }

  if (output) {
    await writeFile(path.join(output, state + ".svg"),
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 500">\n${layers.join("\n")}\n</svg>\n`);
  }
  const file = output ? path.join(output, state + ".ts") : new URL(`../src/internal/traces/${state}.ts`, import.meta.url);
  const plain = `// Generated by tools/trace-lettering.ts from tools/artwork/traces/${state}.ts; do not edit.
// Traced from ${sources.map((source) => source.url).join(" and ")}, in plate units.

${exports.join("\n\n")}
`;
  const packed = packTraceModule(plain);
  if (output && packed) {
    await copyFile(new URL("../src/internal/traces/decode-trace.ts", import.meta.url), path.join(output, "decode-trace.ts"));
  }
  await writeFile(file, packed?.source ?? plain);
}
