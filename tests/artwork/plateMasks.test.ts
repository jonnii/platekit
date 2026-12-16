import { expect, it } from "bun:test";
import { partitionColumns, rectangleMask } from "../../tools/artwork/comparison/masks";

it("keeps footer exclusions in every column and preserves the total scored area", () => {
  // Two rows with lettering excluded across column boundaries.
  const mask = Uint8Array.from([1, 1, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1, 1, 0, 0, 0, 0, 0, 1, 0]);
  const columns = partitionColumns(mask, 10, 5);
  expect(columns).toHaveLength(5);
  for (let i = 0; i < mask.length; i++) {
    expect(columns.reduce((total, column) => total + column[i], 0)).toBe(mask[i]);
    for (let column = 0; column < 5; column++) {
      if (Math.floor(i % 10 / 2) !== column) expect(columns[column][i]).toBe(0);
    }
  }
  expect([...mask]).toEqual([1, 1, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1, 1, 0, 0, 0, 0, 0, 1, 0]);
});

it("clips overlapping, fractional and off-canvas rectangles to the original pixel predicate", () => {
  const rects = [
    { x: -3.2, y: 0.7, width: 6.6, height: 2.3 },
    { x: 2, y: -1, width: 2, height: 6 },
    { x: 4.2, y: 3, width: 10, height: 4 },
    { x: -6, y: 2, width: 3, height: 2 },
    { x: 9, y: 0, width: 3, height: 1 },
  ];
  const expected = Uint8Array.from({ length: 35 }, (_, i) => {
    const x = i % 7, y = Math.floor(i / 7);
    return Number(rects.some((r) => x >= r.x && y >= r.y && x < r.x + r.width && y < r.y + r.height));
  });
  expect(rectangleMask(rects, 7, 5)).toEqual(expected);
  expect(rectangleMask([], 7, 5)).toEqual(new Uint8Array(35));
});
