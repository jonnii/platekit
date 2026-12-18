import type { Rect } from "../profiles/index.tsx";

/** Partition a scored mask without reintroducing any excluded lettering. */
export function partitionColumns(mask: Uint8Array, width: number, count: number): Uint8Array[] {
  const columns = Array.from({ length: count }, () => new Uint8Array(mask.length));
  for (let i = 0; i < mask.length; i++) {
    const column = Math.floor((i % width) * count / width);
    columns[column][i] = mask[i];
  }
  return columns;
}

/** Fill the union of half-open rectangles, clipped to integer pixel coordinates. */
export function rectangleMask(rects: readonly Rect[], width: number, height: number) {
  const mask = new Uint8Array(width * height);
  for (const rect of rects) {
    const left = Math.max(0, Math.ceil(rect.x));
    const right = Math.min(width, Math.ceil(rect.x + rect.width));
    if (left >= right) continue;
    const bottom = Math.min(height, rect.y + rect.height);
    for (let y = Math.max(0, Math.ceil(rect.y)); y < bottom; y++) {
      mask.fill(1, y * width + left, y * width + right);
    }
  }
  return mask;
}
