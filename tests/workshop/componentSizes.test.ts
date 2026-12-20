import { expect, it } from "bun:test";
import path from "node:path";
import { gallerySizes } from "../../workshop/server/component-sizes";

it("rebuilds gallery entries only for changed plates and their shared dependencies", async () => {
  const cache = gallerySizes();
  const ga = await cache.get("GA"), ny = await cache.get("NY");
  cache.invalidate(path.resolve("src/plates/GeorgiaPlate.tsx"));
  const updated = await cache.get("GA");
  expect(updated).not.toBe(ga);
  expect(updated.size).toEqual(ga.size);
  expect(await cache.get("NY")).toBe(ny);
  cache.invalidate(path.resolve("src/internal/PlateFrame.tsx"));
  expect(await cache.get("GA")).not.toBe(updated);
  expect(await cache.get("NY")).not.toBe(ny);
});
