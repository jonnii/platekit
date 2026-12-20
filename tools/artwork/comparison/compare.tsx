import { partitionColumns, rectangleMask } from "./masks";
import { optionalFeatureRects } from "../optional-features";
import { AGREEMENT_SETTINGS, AGREEMENT_VERSION, featureRegions, prepareAgreement } from "./agreement";
import { rasterizePlateRaw } from "./raster";
import { diagnose, diagnosticWindows } from "./diagnostics";
import { mkdir, readFile } from "node:fs/promises";
import { createHash } from "node:crypto";
import path from "node:path";
import { renderToString } from "react-dom/server";
import sharp from "sharp";
import pixelmatch from "pixelmatch";

/*
 * ARTWORK-ONLY MODE (default)
 *
 * The rasterizer cannot resolve any of the plate fonts. librsvg resolves families
 * through fontconfig, so it sees neither the `var(--font-plate-*)` CSS variables
 * (those only exist on the page) nor the font files themselves — Zurich Extra
 * Condensed and the other plate faces all silently fall back to one default
 * serif. Embedding them as a base64 @font-face does not help; librsvg ignores
 * @font-face.
 *
 * That is not a cosmetic problem. The fallback serif is far wider than Zurich, so
 * the registration overflows the viewBox, gets clipped, and bleeds down into the
 * scenery — which drags alignment off and contaminates regions that have nothing
 * to do with type. Scored that way, a good plate reads as ~58% structural
 * similarity and 0.05 SSIM, and a baseline would bake the artifact in.
 *
 * So by default we strip live <text> and the registration from the render and mask
 * those text regions out of the reference. Fixed lettering drawn as outlines
 * (traced words and font-probe wordmarks) renders exactly, so text regions where
 * it dominates are scored with the artwork; registrations never are, since a
 * reference's sample serial is not ours. Live-text typography is still chosen
 * visually, against a cropped wordmark — see the workshop's font probes.
 *
 * `--with-text` restores the old behaviour. Do not trust its numbers unless the
 * fonts genuinely resolve; switching to @resvg/resvg-js, which accepts explicit
 * font files, would be the way to make that mode meaningful.
 */

import { PLATE_PROFILES, type PlateProfile, type Rect } from "../profiles";
import { ARTWORK_WIDTH as WIDTH, ARTWORK_HEIGHT as HEIGHT } from "../config";

function outputPaths(slug: string, directory: string) {
  const p = (name: string) => path.join(directory, `${slug}-${name}.png`);
  return {
    renderedRaw: p("rendered"),
    renderedAligned: p("rendered-aligned"),
    renderedNormalized: p("rendered-normalized"),
    referenceResized: p("reference-resized"),
    diffFull: p("diff"),
    diffAnnotated: p("diff-annotated"),
    topRef: p("top-ref"),
    topRendered: p("top-rendered"),
    topDiff: p("top-diff"),
    bottomRef: p("crop-ref"),
    bottomRendered: p("crop-rendered"),
    bottomDiff: p("crop-diff"),
    scoringMask: p("scoring-mask"),
    heatmap: p("heatmap"),
  };
}

export type RegionMetric = {
  mismatchedPixels: number;
  totalPixels: number;
  similarityPct: number;
  diffPct: number;
};

type Blob = {
  area: number;
  minX: number;
  minY: number;
  maxX: number;
  maxY: number;
  centerX: number;
  centerY: number;
  region: string;
};

export type CompareOptions = {
  /** Omit for an in-memory measurement without PNGs or blob diagnostics. */
  imageDirectory?: string;
  /** Evaluate a proposed drawing against this state's unchanged scoring profile. */
  render?: PlateProfile["render"];
  plateText?: string;
  threshold?: number;
  align?: boolean;
  calibrate?: boolean;
  withText?: boolean;
  log?: (message: string) => void;
};

function createMaskFromRects(rects: readonly Rect[] = []) {
  return rectangleMask(rects, WIDTH, HEIGHT);
}

function band(start: number, end: number) {
  return createMaskFromRects([{ x: 0, y: start, width: WIDTH, height: end - start }]);
}

function maskPixelCount(mask: Uint8Array): number {
  let total = 0;
  for (let i = 0; i < mask.length; i++) total += mask[i];
  return total;
}

type RegionComparison = { rendered: Uint32Array; threshold: number; mismatchedPixels: number };

/** Copy whole RGBA pixels and reuse both scratch images across regions. */
function regionMeasurer(reference: Uint8Array, rendered: Uint8Array, threshold: number,
  previous: WeakMap<Uint8Array, RegionComparison>) {
  const pixels = (bytes: Uint8Array) => new Uint32Array(bytes.buffer, bytes.byteOffset, bytes.length / 4);
  const a = pixels(reference), b = pixels(rendered);
  const left = new Uint8Array(reference.length), right = new Uint8Array(rendered.length);
  const maskedA = pixels(left), maskedB = pixels(right);
  return (mask: Uint8Array, diff?: Buffer): RegionMetric => {
    // Reuse a count only if every scored RGBA byte is unchanged. Both images
    // are zero outside the mask, so their anti-alias neighborhoods also match.
    let last = previous.get(mask);
    if (diff || last?.threshold !== threshold) last = undefined;
    let totalPixels = 0;
    for (let i = 0; i < mask.length; i++) {
      if (mask[i]) {
        maskedA[i] = a[i];
        maskedB[i] = b[i];
        if (last && last.rendered[i] !== b[i]) last = undefined;
        totalPixels++;
      } else {
        maskedA[i] = maskedB[i] = 0;
      }
    }
    // Preserve pixelmatch's anti-alias checks at each mask boundary.
    const mismatchedPixels = last?.mismatchedPixels
      ?? (totalPixels || diff ? pixelmatch(left, right, diff, WIDTH, HEIGHT, { threshold }) : 0);
    previous.set(mask, { rendered: b, threshold, mismatchedPixels });
    const similarityPct = totalPixels === 0 ? 0 : ((totalPixels - mismatchedPixels) / totalPixels) * 100;
    return { mismatchedPixels, totalPixels, similarityPct, diffPct: 100 - similarityPct };
  };
}

function toGrayscale(raw: Uint8Array): Float32Array {
  const gray = new Float32Array(WIDTH * HEIGHT);
  for (let i = 0; i < WIDTH * HEIGHT; i++) {
    const idx = i * 4;
    gray[i] = 0.2126 * raw[idx] + 0.7152 * raw[idx + 1] + 0.0722 * raw[idx + 2];
  }
  return gray;
}

function findBestTranslation(refGray: Float32Array, renderedRaw: Uint8Array, mask: Uint8Array) {
  const maxOffset = 8;
  const step = 2;
  // Pad once with the white backing so every translation is a single index offset.
  const stride = WIDTH + 2 * maxOffset;
  const padded = new Float32Array(stride * (HEIGHT + 2 * maxOffset)).fill(255);
  const gray = toGrayscale(renderedRaw);
  const samples = new Uint32Array(Math.ceil(WIDTH / step) * Math.ceil(HEIGHT / step));
  const values = new Float32Array(samples.length);
  let count = 0;
  for (let y = 0; y < HEIGHT; y++) {
    const row = (y + maxOffset) * stride + maxOffset;
    padded.set(gray.subarray(y * WIDTH, (y + 1) * WIDTH), row);
    if (y % step) continue;
    for (let x = 0; x < WIDTH; x += step) {
      if (!mask[y * WIDTH + x]) continue;
      samples[count] = row + x;
      values[count++] = refGray[y * WIDTH + x];
    }
  }

  let best = { dx: 0, dy: 0, mae: Number.POSITIVE_INFINITY };
  if (!count) return best;
  // Preserve the original scan order and tie breaking.
  for (let dy = -maxOffset; dy <= maxOffset; dy++) {
    for (let dx = -maxOffset; dx <= maxOffset; dx++) {
      const offset = dy * stride + dx;
      let error = 0;
      for (let i = 0; i < count; i++) {
        error += Math.abs(values[i] - padded[samples[i] - offset]);
      }
      const mae = error / count;
      if (mae < best.mae) best = { dx, dy, mae };
    }
  }
  return best;
}

function shiftImage(raw: Uint8Array, dx: number, dy: number) {
  if (dx === 0 && dy === 0) return raw;
  const out = Buffer.alloc(raw.length, 255);
  const start = Math.max(0, -dx);
  const length = (WIDTH - Math.abs(dx)) * 4;
  for (let y = Math.max(0, -dy); y < Math.min(HEIGHT, HEIGHT - dy); y++) {
    const source = (y * WIDTH + start) * 4;
    out.set(raw.subarray(source, source + length), source + (dy * WIDTH + dx) * 4);
  }
  return out;
}

function meanRgb(raw: Uint8Array, mask: Uint8Array): { r: number; g: number; b: number } {
  let rSum = 0;
  let gSum = 0;
  let bSum = 0;
  let count = 0;
  for (let i = 0; i < mask.length; i++) {
    if (!mask[i]) continue;
    const idx = i * 4;
    rSum += raw[idx];
    gSum += raw[idx + 1];
    bSum += raw[idx + 2];
    count++;
  }
  if (count === 0) return { r: 255, g: 255, b: 255 };
  return { r: rSum / count, g: gSum / count, b: bSum / count };
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function applyColorCalibration(raw: Uint8Array, gains: { r: number; g: number; b: number }): Uint8Array {
  const table = (gain: number) => Uint8Array.from({ length: 256 }, (_, i) => clamp(Math.round(i * gain), 0, 255));
  const r = table(gains.r), g = table(gains.g), b = table(gains.b);
  const out = Buffer.from(raw);
  for (let i = 0; i < out.length; i += 4) {
    out[i] = r[out[i]];
    out[i + 1] = g[out[i + 1]];
    out[i + 2] = b[out[i + 2]];
  }
  return out;
}

function maskedSsim(referenceRaw: Uint8Array, renderedRaw: Uint8Array, mask: Uint8Array): number {
  const n = maskPixelCount(mask);
  if (n < 2) return 0;

  let sumX = 0;
  let sumY = 0;
  for (let i = 0; i < mask.length; i++) {
    if (!mask[i]) continue;
    const idx = i * 4;
    const x = 0.2126 * referenceRaw[idx] + 0.7152 * referenceRaw[idx + 1] + 0.0722 * referenceRaw[idx + 2];
    const y = 0.2126 * renderedRaw[idx] + 0.7152 * renderedRaw[idx + 1] + 0.0722 * renderedRaw[idx + 2];
    sumX += x;
    sumY += y;
  }
  const meanX = sumX / n;
  const meanY = sumY / n;

  let varX = 0;
  let varY = 0;
  let covXY = 0;
  for (let i = 0; i < mask.length; i++) {
    if (!mask[i]) continue;
    const idx = i * 4;
    const x = 0.2126 * referenceRaw[idx] + 0.7152 * referenceRaw[idx + 1] + 0.0722 * referenceRaw[idx + 2];
    const y = 0.2126 * renderedRaw[idx] + 0.7152 * renderedRaw[idx + 1] + 0.0722 * renderedRaw[idx + 2];
    const dx = x - meanX;
    const dy = y - meanY;
    varX += dx * dx;
    varY += dy * dy;
    covXY += dx * dy;
  }

  const denom = n - 1;
  if (denom <= 0) return 0;
  varX /= denom;
  varY /= denom;
  covXY /= denom;

  const c1 = (0.01 * 255) ** 2;
  const c2 = (0.03 * 255) ** 2;
  const numerator = (2 * meanX * meanY + c1) * (2 * covXY + c2);
  const denominator = (meanX * meanX + meanY * meanY + c1) * (varX + varY + c2);
  if (denominator === 0) return 0;
  return numerator / denominator;
}

function sobelEdges(gray: Float32Array, threshold = 40) {
  const edges = new Uint8Array(WIDTH * HEIGHT);

  for (let y = 1; y < HEIGHT - 1; y++) {
    for (let x = 1; x < WIDTH - 1; x++) {
      const tl = gray[(y - 1) * WIDTH + (x - 1)];
      const tc = gray[(y - 1) * WIDTH + x];
      const tr = gray[(y - 1) * WIDTH + (x + 1)];
      const ml = gray[y * WIDTH + (x - 1)];
      const mr = gray[y * WIDTH + (x + 1)];
      const bl = gray[(y + 1) * WIDTH + (x - 1)];
      const bc = gray[(y + 1) * WIDTH + x];
      const br = gray[(y + 1) * WIDTH + (x + 1)];

      const gx = -tl - 2 * ml - bl + tr + 2 * mr + br;
      const gy = -tl - 2 * tc - tr + bl + 2 * bc + br;
      const magnitude = Math.sqrt(gx * gx + gy * gy);
      if (magnitude >= threshold) {
        edges[y * WIDTH + x] = 1;
      }
    }
  }

  // Sobel never marks the outermost rows or columns. Expand each detected
  // edge by one pixel without probing nine neighbors at every blank pixel.
  const dilated = new Uint8Array(edges.length);
  for (let i = 0; i < edges.length; i++) {
    if (!edges[i]) continue;
    for (let row = i - WIDTH; row <= i + WIDTH; row += WIDTH) {
      dilated[row - 1] = dilated[row] = dilated[row + 1] = 1;
    }
  }
  return { edges, dilated };
}

function maskedEdgeF1(reference: ReturnType<typeof sobelEdges>, renderedRaw: Uint8Array, mask: Uint8Array) {
  const { edges: refEdges, dilated: refDilated } = reference;
  const { edges: renderedEdges, dilated: renderedDilated } = sobelEdges(toGrayscale(renderedRaw));

  let tp = 0;
  let fp = 0;
  let fn = 0;

  for (let i = 0; i < mask.length; i++) {
    if (!mask[i]) continue;
    const isPred = renderedEdges[i] === 1;
    const isTrue = refEdges[i] === 1;

    if (isPred) {
      if (refDilated[i]) tp++;
      else fp++;
    }
    if (isTrue && !renderedDilated[i]) {
      fn++;
    }
  }

  const precision = tp + fp === 0 ? 0 : tp / (tp + fp);
  const recall = tp + fn === 0 ? 0 : tp / (tp + fn);
  const f1 = precision + recall === 0 ? 0 : (2 * precision * recall) / (precision + recall);
  return { precision, recall, f1 };
}

function diffToMismatchMap(diffBuffer: Buffer, mask: Uint8Array): Uint8Array {
  const out = new Uint8Array(mask.length);
  for (let i = 0; i < mask.length; i++) {
    if (!mask[i]) continue;
    const idx = i * 4;
    const r = diffBuffer[idx];
    const g = diffBuffer[idx + 1];
    const b = diffBuffer[idx + 2];
    if (r > 200 && g < 120 && b < 120) {
      out[i] = 1;
    }
  }
  return out;
}

function classifyRegion(
  centerX: number,
  centerY: number,
  topEnd: number,
  bottomStart: number,
): string {
  if (centerY < topEnd) {
    return "top-band";
  }
  if (centerY >= bottomStart) {
    const colWidth = WIDTH / 5;
    const col = Math.min(4, Math.floor(centerX / colWidth));
    const labels = ["bottom-far-left", "bottom-center-left", "bottom-center", "bottom-center-right", "bottom-far-right"];
    return labels[col];
  }
  return "middle-artwork";
}

function findLargestBlobs(
  mismatchMap: Uint8Array,
  topEnd: number,
  bottomStart: number,
  maxBlobs = 12,
): Blob[] {
  const visited = new Uint8Array(mismatchMap.length);
  const blobs: Blob[] = [];
  const neighbors = [-1, 1, -WIDTH, WIDTH];

  for (let i = 0; i < mismatchMap.length; i++) {
    if (!mismatchMap[i] || visited[i]) continue;

    const queue: number[] = [i];
    visited[i] = 1;

    let area = 0;
    let sumX = 0;
    let sumY = 0;
    let minX = WIDTH;
    let minY = HEIGHT;
    let maxX = 0;
    let maxY = 0;

    while (queue.length > 0) {
      const current = queue.pop() as number;
      const y = Math.floor(current / WIDTH);
      const x = current - y * WIDTH;

      area++;
      sumX += x;
      sumY += y;
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;

      for (const delta of neighbors) {
        const next = current + delta;
        if (next < 0 || next >= mismatchMap.length) continue;

        const ny = Math.floor(next / WIDTH);
        const nx = next - ny * WIDTH;
        if (Math.abs(nx - x) + Math.abs(ny - y) !== 1) continue;
        if (!mismatchMap[next] || visited[next]) continue;

        visited[next] = 1;
        queue.push(next);
      }
    }

    if (area < 40) continue;
    const centerX = sumX / area;
    const centerY = sumY / area;
    blobs.push({
      area,
      minX,
      minY,
      maxX,
      maxY,
      centerX,
      centerY,
      region: classifyRegion(centerX, centerY, topEnd, bottomStart),
    });
  }

  blobs.sort((a, b) => b.area - a.area);
  return blobs.slice(0, maxBlobs);
}

function drawRect(raw: Uint8Array, rect: Rect, rgba: [number, number, number, number], thickness = 2) {
  const x1 = clamp(Math.floor(rect.x), 0, WIDTH - 1);
  const y1 = clamp(Math.floor(rect.y), 0, HEIGHT - 1);
  const x2 = clamp(Math.floor(rect.x + rect.width - 1), 0, WIDTH - 1);
  const y2 = clamp(Math.floor(rect.y + rect.height - 1), 0, HEIGHT - 1);

  for (let t = 0; t < thickness; t++) {
    for (let x = x1; x <= x2; x++) {
      const top = ((y1 + t) * WIDTH + x) * 4;
      const bottom = ((y2 - t) * WIDTH + x) * 4;
      raw[top] = rgba[0];
      raw[top + 1] = rgba[1];
      raw[top + 2] = rgba[2];
      raw[top + 3] = rgba[3];
      raw[bottom] = rgba[0];
      raw[bottom + 1] = rgba[1];
      raw[bottom + 2] = rgba[2];
      raw[bottom + 3] = rgba[3];
    }
    for (let y = y1; y <= y2; y++) {
      const left = (y * WIDTH + (x1 + t)) * 4;
      const right = (y * WIDTH + (x2 - t)) * 4;
      raw[left] = rgba[0];
      raw[left + 1] = rgba[1];
      raw[left + 2] = rgba[2];
      raw[left + 3] = rgba[3];
      raw[right] = rgba[0];
      raw[right + 1] = rgba[1];
      raw[right + 2] = rgba[2];
      raw[right + 3] = rgba[3];
    }
  }
}

function rawImage(pixels: Uint8Array) {
  return sharp(pixels, { raw: { width: WIDTH, height: HEIGHT, channels: 4 } });
}

function saveImage(pixels: Uint8Array, file: string) {
  return rawImage(pixels).png().toFile(file);
}

function saveBand(pixels: Uint8Array, top: number, height: number, file: string) {
  return rawImage(pixels).extract({ left: 0, width: WIDTH, top, height }).png().toFile(file);
}

function scoringMask(mask: Uint8Array, detail: Uint8Array) {
  const pixels = Buffer.alloc(mask.length * 4);
  for (let i = 0; i < mask.length; i++) {
    const k = 4 * i;
    if (!mask[i]) pixels[k] = pixels[k + 1] = pixels[k + 2] = 35;
    else if (detail[i]) {
      pixels[k + 1] = 180;
      pixels[k + 2] = 210;
    } else pixels[k] = pixels[k + 1] = pixels[k + 2] = 220;
    pixels[k + 3] = 255;
  }
  return pixels;
}

async function analyze(state: string, reference: Buffer, mask: Uint8Array) {
  const regions = featureRegions(state, mask, WIDTH, HEIGHT);
  const score = await prepareAgreement(reference, WIDTH, HEIGHT, mask, regions, diagnosticWindows(state, WIDTH, HEIGHT));
  const hash = createHash("sha256").update(mask);
  for (const region of regions) hash.update(region.label).update(region.mask);
  return { score, maskKey: hash.digest("hex") };
}

function scoringLayout(state: string, profile: PlateProfile, maskedTextRects: Rect[], reference: Buffer) {
  const { topEnd, bottomStart } = profile;
  const masks = {
    full: band(0, HEIGHT),
    topBand: band(0, topEnd),
    topStripes: createMaskFromRects(profile.features.stripes),
    topWordmark: createMaskFromRects(profile.features.wordmark),
    topFrameBolts: createMaskFromRects(profile.features.frameAndBolts),
    bottomBand: band(bottomStart, HEIGHT),
    scenicCore: band(profile.scenicCore.y0, profile.scenicCore.y1),
    stripeZone: createMaskFromRects(profile.stripeZone),
    alignmentAnchor: createMaskFromRects(profile.alignmentAnchor),
    whitePatches: createMaskFromRects(profile.whitePatches),
  };

  // Holes and decals are always excluded. Calibration still uses its blank
  // patches even if they lie inside a masked text rectangle.
  const optional = createMaskFromRects(optionalFeatureRects(state));
  const text = createMaskFromRects(maskedTextRects);
  for (const [key, mask] of Object.entries(masks)) {
    const excludeText = key !== "whitePatches";
    for (let i = 0; i < mask.length; i++) {
      if (optional[i] || (excludeText && text[i])) mask[i] = 0;
    }
  }

  let bottomColumns: Uint8Array[] | undefined;
  let analysis: ReturnType<typeof analyze> | undefined;
  return {
    masks,
    analysis: () => analysis ??= analyze(state, reference, masks.full),
    columns: () => bottomColumns ??= partitionColumns(masks.bottomBand, WIDTH, 5),
    previous: new WeakMap<Uint8Array, RegionComparison>(),
  };
}

async function loadReference(state: string, referencePath: string, expectedSha256?: string) {
  const profile = PLATE_PROFILES[state];
  if (!profile) throw new Error(`Unknown --state=${state}. Known: ${Object.keys(PLATE_PROFILES).join(", ")}`);
  const bytes = await readFile(referencePath);
  if (expectedSha256 !== undefined && createHash("sha256").update(bytes).digest("hex") !== expectedSha256) {
    throw new Error(`${state}: preserved reference checksum changed. Update its provenance deliberately before scoring.`);
  }
  const referenceRaw = await sharp(bytes).resize(WIDTH, HEIGHT, { fit: "fill" }).ensureAlpha().raw().toBuffer();
  const hash = createHash("sha256").update(referenceRaw);
  for (const source of ["./compare.tsx", "./agreement.ts", "./diagnostics.ts", "./masks.ts", "./raster.ts", "../optional-features.ts", "../profiles/index.tsx", "../config.ts"]) {
    hash.update(await readFile(new URL(source, import.meta.url)));
  }
  // Lettering coverage can change between trials. Only retain the last
  // layout, and never share its masks or scores with another reference.
  let cached: { key: string; layout: ReturnType<typeof scoringLayout> } | undefined;
  function layout(excluded: Rect[]) {
    const key = JSON.stringify(excluded);
    if (cached?.key !== key) cached = { key, layout: scoringLayout(state, profile, excluded, referenceRaw) };
    return cached.layout;
  }
  const gray = toGrayscale(referenceRaw);
  return { state, profile, referencePath, referenceRaw, gray, edges: sobelEdges(gray), layout, referenceKey: hash.digest("hex") };
}

/** Pin one crop for a series of experiments. Prepare again to pick up a new crop. */
export async function prepareComparison(state: string, referencePath: string, expectedSha256?: string) {
  const reference = await loadReference(state, referencePath, expectedSha256);
  return async (options: CompareOptions = {}) => {
    const { report, details } = await comparePlate(reference, options);
    return { ...report, metrics: { ...report.metrics, ...details() } };
  };
}

/** Batch workers consume a subset of the report. All regression and evidence runs use prepareComparison. */
export async function compareForDashboard(state: string, referencePath: string, expectedSha256?: string) {
  const reference = await loadReference(state, referencePath, expectedSha256);
  return (await comparePlate(reference, {})).report;
}

async function comparePlate(
  reference: Awaited<ReturnType<typeof loadReference>>,
  options: CompareOptions,
) {
  const { state, profile, referencePath, referenceRaw } = reference;
  const { plateText = profile.defaultPlate, threshold = 0.15, align = true,
    calibrate = profile.calibrate ?? true, withText = false, log = () => {} } = options;
  if (!Number.isFinite(threshold) || threshold <= 0 || threshold >= 1) throw new Error(`Invalid --threshold value: ${threshold}`);
  const { topEnd, bottomStart } = profile;
  log(`Rendering ${profile.label} plate component...`);
  const html = renderToString((options.render ?? profile.render)(plateText));
  const svgMatch = html.match(/<svg[\s\S]*<\/svg>/);
  if (!svgMatch) {
    throw new Error("Failed to extract SVG from rendered HTML");
  }
  let svg = svgMatch[0];
  const liveTextCount = svg.match(/<text\b/g)?.length ?? 0;
  const scoredTextRects: Rect[] = [];
  let maskedTextRects: Rect[] = [];
  if (!withText) {
    // Score fixed lettering that is drawn as outlines (traced words, font-probe wordmarks): it renders
    // exactly here. Registrations never match a reference's sample serial, and live <text> cannot resolve
    // the app's font variables in this rasteriser, so both are removed and their regions stay masked.
    const liveText = /<text\b[\s\S]*?<\/text>/g;
    const outlined = (kind: string) => new RegExp(`<g data-${kind}="[^"]*"[^>]*><g [^>]*>[\\s\\S]*?<\\/g><\\/g>`, "g");
    const before = svg.length;
    const scored = svg.replace(liveText, "").replace(outlined("registration"), "");
    // A text rect is scored when outlined lettering dominates it in our render; decal, sticker and
    // registration rects (no lettering of ours) and rects dominated by live text stay masked. Masks are whole
    // profile rects, never our own pixel positions, so layout changes stay comparable under the regression gate.
    // Text pixels come from renders of the text layers alone on a transparent canvas, so the masks (and the
    // comparison key) do not depend on the artwork behind the lettering.
    const root = svg.match(/^<svg[^>]*>/)![0];
    const layer = async (parts: string[]) => {
      if (!parts.length) return undefined;
      return sharp(Buffer.from(`${root}${parts.join("")}</svg>`), { density: 200 })
        .resize(WIDTH, HEIGHT, { fit: "fill" }).ensureAlpha().raw().toBuffer();
    };
    const [lettering, other] = await Promise.all([
      layer(svg.match(outlined("lettering")) ?? []),
      layer(svg.match(liveText) ?? []),
    ]);
    const inked = (layer: Buffer, x: number, y: number) => layer[(y * WIDTH + x) * 4 + 3]! > 64;
    maskedTextRects = profile.textRects.filter((rect) => {
      let letters = 0, others = 0;
      for (let y = Math.max(0, rect.y); y < Math.min(HEIGHT, rect.y + rect.height); y++)
        for (let x = Math.max(0, rect.x); x < Math.min(WIDTH, rect.x + rect.width); x++) {
          if (lettering && inked(lettering, x, y)) letters++;
          if (other && inked(other, x, y)) others++;
        }
      const score = letters > rect.width * rect.height * .005 && others < letters;
      if (score) scoredTextRects.push(rect);
      return !score;
    });
    svg = scored;
    log(`Artwork and outlined lettering: stripped ${before - svg.length} bytes of registration and live <text>; `
      + `scoring ${scoredTextRects.length} of ${profile.textRects.length} text regions.`);
  }

  const { masks, columns, previous, analysis } = reference.layout(maskedTextRects);

  log(`Rasterizing component to ${WIDTH}x${HEIGHT}...`);
  const renderedRaw = await rasterizePlateRaw(svg, WIDTH, HEIGHT);
  let processedRenderedRaw: Uint8Array = renderedRaw;
  let alignment = { dx: 0, dy: 0, mae: 0 };
  if (align) {
    log("Finding best translational alignment...");
    alignment = findBestTranslation(reference.gray, processedRenderedRaw, masks.alignmentAnchor);
    processedRenderedRaw = shiftImage(processedRenderedRaw, alignment.dx, alignment.dy);
    if (alignment.mae > 60) {
      log(`Warning: high alignment MAE (${alignment.mae.toFixed(2)}); compare scores may be less reliable.`);
    }
  }
  const aligned = processedRenderedRaw;

  // New agreement metrics use actual rendered colors. Legacy calibrated metrics
  // remain available for diagnostics, but cannot conceal a wrong base color.
  const { score, maskKey } = await analysis();
  const comparisonKey = createHash("sha256").update(reference.referenceKey).update(maskKey)
    .update(JSON.stringify({ state, profile, plateText, threshold, align, calibrate, withText,
      settings: AGREEMENT_SETTINGS, version: AGREEMENT_VERSION })).digest("hex");
  const { metrics: agreement, detailMask, windows, mismatches, unaligned } =
    await score(processedRenderedRaw, threshold, alignment.dx || alignment.dy ? renderedRaw : undefined);
  const refMean = meanRgb(referenceRaw, masks.whitePatches);
  const diagnostics = diagnose(state, alignment, agreement, unaligned, liveTextCount, scoredTextRects.length, windows, refMean);
  log(`Feature pixel agreement: ${agreement.pixelAgreement?.toFixed(2) ?? "not scored"}%`);
  log(`Shape agreement: ${agreement.shapeAgreement?.toFixed(2) ?? "not scored"}%; color agreement: ${agreement.colorAgreement?.toFixed(2) ?? "not scored"}%`);
  log(`Scoring coverage: ${agreement.coveragePct.toFixed(1)}%; detail share: ${agreement.detailSharePct.toFixed(1)}%`);

  let calibration = {
    enabled: false,
    referenceMean: { r: 255, g: 255, b: 255 },
    renderedMean: { r: 255, g: 255, b: 255 },
    gains: { r: 1, g: 1, b: 1 },
  };
  if (calibrate) {
    log("Applying color calibration from white sample patches...");
    const renderedMean = meanRgb(processedRenderedRaw, masks.whitePatches);
    const gains = {
      r: clamp(refMean.r / Math.max(1, renderedMean.r), 0.85, 1.15),
      g: clamp(refMean.g / Math.max(1, renderedMean.g), 0.85, 1.15),
      b: clamp(refMean.b / Math.max(1, renderedMean.b), 0.85, 1.15),
    };
    processedRenderedRaw = applyColorCalibration(processedRenderedRaw, gains);
    calibration = {
      enabled: true,
      referenceMean: refMean,
      renderedMean,
      gains,
    };
  }

  const measure = regionMeasurer(referenceRaw, processedRenderedRaw, threshold, previous);
  const diff = options.imageDirectory ? Buffer.alloc(referenceRaw.length) : undefined;
  const full = measure(masks.full, diff);
  const scenicSsim = maskedSsim(referenceRaw, processedRenderedRaw, masks.scenicCore);
  const scenicEdge = maskedEdgeF1(reference.edges, processedRenderedRaw, masks.scenicCore);

  let outputs: ReturnType<typeof outputPaths> | undefined;
  let topDiffBlobs: Blob[] | undefined;
  if (options.imageDirectory && diff) {
    await mkdir(options.imageDirectory, { recursive: true });
    outputs = outputPaths(profile.slug, options.imageDirectory);
    topDiffBlobs = findLargestBlobs(diffToMismatchMap(diff, masks.full), topEnd, bottomStart, 12);
    const annotated = Buffer.from(diff);
    for (const blob of topDiffBlobs) {
      drawRect(annotated, {
        x: blob.minX, y: blob.minY, width: blob.maxX - blob.minX + 1, height: blob.maxY - blob.minY + 1,
      }, [20, 220, 20, 255], 2);
    }
    const bottomHeight = HEIGHT - bottomStart;
    // Transparent overlay of actual agreement misses, before legacy calibration.
    for (let i = 0; i < masks.full.length; i++) {
      if (!masks.full[i]) mismatches[i * 4 + 3] = 0;
    }
    await Promise.all([
      saveImage(mismatches, outputs.heatmap),
      saveImage(referenceRaw, outputs.referenceResized),
      saveImage(renderedRaw, outputs.renderedRaw),
      saveImage(aligned, outputs.renderedAligned),
      saveImage(processedRenderedRaw, outputs.renderedNormalized),
      saveImage(scoringMask(masks.full, detailMask), outputs.scoringMask),
      saveImage(diff, outputs.diffFull),
      saveImage(annotated, outputs.diffAnnotated),
      saveBand(referenceRaw, 0, topEnd, outputs.topRef),
      saveBand(processedRenderedRaw, 0, topEnd, outputs.topRendered),
      saveBand(diff, 0, topEnd, outputs.topDiff),
      saveBand(referenceRaw, bottomStart, bottomHeight, outputs.bottomRef),
      saveBand(processedRenderedRaw, bottomStart, bottomHeight, outputs.bottomRendered),
      saveBand(diff, bottomStart, bottomHeight, outputs.bottomDiff),
    ]);
  }

  const report = {
    settings: {
      state,
      scoringVersion: AGREEMENT_VERSION,
      comparisonKey,
      agreementSettings: AGREEMENT_SETTINGS,
      agreementCalibration: false,
      textRects: profile.textRects,
      scoredTextRects,
      profileLabel: profile.label,
      width: WIDTH,
      height: HEIGHT,
      threshold,
      referencePath,
      plateText,
      artworkOnly: !withText,
      alignmentEnabled: align,
      calibrationEnabled: calibrate,
    },
    outputs,
    diagnostics,
    alignment,
    calibration,
    metrics: {
      agreement,
      full,
      structural: full,
      topBand: measure(masks.topBand),
      bottomBand: measure(masks.bottomBand),
      scenicCore: measure(masks.scenicCore),
      scenicSsim,
      scenicEdgeF1: scenicEdge,
    },
    topDiffBlobs,
  };

  function details() {
    // Subdivide the already-masked band; otherwise footer lettering leaks back
    // into the regional diagnostics and regression gate.
    const bottomColumnMasks = columns();
    const bottomColumnLabels = ["far-left", "center-left", "center", "center-right", "far-right"];

    const stripes = measure(masks.topStripes);
    const wordmark = measure(masks.topWordmark);
    const frameAndBolts = measure(masks.topFrameBolts);
    // Structural and full cover exactly the same visible artwork.
    const structuralSsim = maskedSsim(referenceRaw, processedRenderedRaw, masks.full);
    return {
      topFeatures: {
        ...(stripes.totalPixels > 0 && { stripes }),
        ...(wordmark.totalPixels > 0 && { wordmark }),
        ...(frameAndBolts.totalPixels > 0 && { frameAndBolts }),
      },
      stripeZone: measure(masks.stripeZone),
      bottomColumns: bottomColumnMasks.map((mask, index) => ({ label: bottomColumnLabels[index], ...measure(mask) })),
      structuralSsim,
    };
  }
  return { report, details };
}
