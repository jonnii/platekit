import { describe, expect, it } from "bun:test";
import { cleanupChanges } from "../../tools/artwork/cleanup-audit";

function field(...columns: number[]) {
  const width = 40, height = 30;
  const pixels = new Uint8Array(width * height).fill(245);
  for (const x of columns) {
    for (let y = 7; y < 23; y++) pixels[y * width + x] = 50;
  }
  return { width, height, pixels };
}

describe("reference cleanup audit", () => {
  it("detects a new thin spire even inside the serial exclusion", () => {
    const serial = [{ x: 5, y: 5, width: 25, height: 20 }];
    expect(cleanupChanges(field(10), field(20), serial, [])).toEqual([
      { kind: "added", x: 20, y: 7, width: 1, height: 16, area: 16 },
    ]);
  });

  it("flags lost ink outside the serial and ignores hardware and small shifts", () => {
    const hardware = [{ x: 25, y: 5, width: 8, height: 20 }];
    expect(cleanupChanges(field(7, 17), field(10, 29), [], hardware)).toEqual([
      { kind: "removed", x: 17, y: 7, width: 1, height: 16, area: 16 },
    ]);
  });

  it("rejects mismatched input geometry", () => {
    expect(() => cleanupChanges(field(), { ...field(), width: 39 }, [], [])).toThrow("matching");
  });
});
