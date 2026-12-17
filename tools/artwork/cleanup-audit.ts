import { components, type Bitmap } from "./bitmap";
import type { Rect } from "./profiles";

/** Flag high-contrast changes with no nearby counterpart. An erased serial
 * is expected, but new ink in the white space between digits is suspicious. */
export function cleanupChanges(original: Bitmap, cleaned: Bitmap, serial: Rect[], hardware: Rect[]) {
  const { width, height, pixels } = original;
  if (width !== cleaned.width || height !== cleaned.height ||
      pixels.length !== width * height || cleaned.pixels.length !== pixels.length) {
    throw new Error("Expected matching single-channel crops");
  }
  const additions = new Uint8Array(pixels.length);
  const removals = new Uint8Array(pixels.length);
  const radius = 3;
  for (let y = radius; y < height - radius; y++) {
    for (let x = radius; x < width - radius; x++) {
      const i = y * width + x;
      const added = cleaned.pixels[i] < 135 && pixels[i] > 205;
      const removed = cleaned.pixels[i] > 205 && pixels[i] < 135;
      if (!added && !removed) continue;
      const contains = (r: Rect) => x >= r.x && x < r.x + r.width && y >= r.y && y < r.y + r.height;
      if (hardware.some(contains) || (removed && serial.some(contains))) continue;
      // Tolerate small shifts and JPEG noise at existing edges.
      let changed = true;
      for (let dy = -radius; changed && dy <= radius; dy++) {
        for (let dx = -radius; dx <= radius; dx++) {
          const j = i + dy * width + dx;
          if ((added ? pixels[j] : cleaned.pixels[j]) <= 205) {
            changed = false;
            break;
          }
        }
      }
      if (changed) (added ? additions : removals)[i] = 1;
    }
  }
  function regions(mask: Uint8Array, kind: "added" | "removed") {
    return components({ width, height, pixels: mask })
      .filter(c => c.points.length >= 8)
      .map(({ points, ...bounds }) => ({ kind, ...bounds, area: points.length }));
  }
  return [...regions(additions, "added"), ...regions(removals, "removed")].sort((a, b) => b.area - a.area);
}
