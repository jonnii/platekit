import { expect, it } from "bun:test";
import { renderToStaticMarkup as render } from "react-dom/server";
import { getPlateVariants, PLATE_STATES } from "../../src/index.ts";
import Catalog from "../../site/src/Catalog.tsx";
import Progress from "../../site/src/Progress.tsx";
import {
  allDesigns, availableCount, catalog, categories, filterCatalog, targets, totalCount, type Filters,
} from "../../site/src/designCatalog.ts";

const matches = (filters: Partial<Filters>) =>
  filterCatalog({ ...allDesigns, ...filters }).flatMap(row => row.matches);

it("counts every registry component once, including unnamed defaults", () => {
  expect(catalog.map(row => row.state).sort()).toEqual([...PLATE_STATES].sort());
  for (const row of catalog) {
    const ids = getPlateVariants(row.state).map(v => v.id);
    const ready = row.designs.filter(d => d.available);
    expect(ready.map(d => d.id)).toEqual(ids.length ? ids : [undefined]);
    expect(row.available).toBe(ready.length);
    expect(new Set(row.designs.map(d => d.id)).size).toBe(row.designs.length);
    expect(row.designs.every(d => d.name.trim() && d.state === row.state)).toBe(true);
  }
  expect(matches({ status: "Available" })).toHaveLength(availableCount);
  expect(matches({ status: "Planned" })).toHaveLength(totalCount - availableCount);
  expect(matches({})).toHaveLength(totalCount);
});

it("keeps each target in its category and resolves availability within its own state", () => {
  const keys = new Set<string>();
  for (const category of categories) {
    for (const [state, id, name] of targets[category]) {
      const key = state + "/" + id;
      expect(keys.has(key)).toBe(false);
      keys.add(key);
      expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
      const variant = getPlateVariants(state).find(design => design.id === id);
      const design = catalog.find(row => row.state === state)?.designs.find(d => d.id === id);
      expect(design?.category).toBe(category);
      expect(design?.name).toBe(variant?.name ?? name);
      expect(design?.available).toBe(!!variant);
    }
  }
});

it("combines search, status and category and preserves the statewide totals", () => {
  const florida = filterCatalog({ ...allDesigns, query: " fl " });
  expect(florida.map(row => row.state)).toEqual(["FL"]);
  expect(florida[0]!.matches).toEqual(florida[0]!.designs);
  expect(matches({ query: "Florida Endless Summer" }).map(d => d.id)).toEqual(["endless-summer"]);
  expect(matches({ query: "haleakala" }).map(d => d.state)).toEqual(["HI"]);
  expect(matches({ query: "don't tread" }).map(d => d.state)).toEqual(["VA"]);
  expect(matches({ query: "empire-gold", status: "Available" }).map(d => d.state)).toEqual(["NY"]);
  expect(matches({ query: "blackout", category: "Sports & colleges" })).toEqual([]);
  const blackout = matches({ query: "blackout", category: "Retro & blackout" });
  expect(blackout.map(d => d.state).sort()).toEqual(["IA", "IN", "MN", "WI"]);
  expect(matches({ query: "blackout", status: "Planned" })).toEqual(blackout.filter(d => !d.available));
});

it("shows coverage separately from reference quality and only previews available designs", () => {
  const progress = render(<Progress browse={() => {}} />);
  expect(progress).toContain(`value="${availableCount}" max="${totalCount}"`);
  expect(progress).toContain(`${totalCount - availableCount} planned`);
  const show = (status: Filters["status"]) =>
    render(<Catalog filters={{ ...allDesigns, status }} setFilters={() => {}} preview={() => {}} />);
  const planned = show("Planned");
  expect(planned).not.toContain("#playground");
  expect(planned).not.toContain("<svg");
  expect(planned.match(/<li>/g)).toHaveLength(totalCount - availableCount);
  expect(show("All").match(/href="#playground"/g)).toHaveLength(availableCount);
});
