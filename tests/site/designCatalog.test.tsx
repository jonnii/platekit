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

it("combines search and category and preserves the statewide totals", () => {
  const florida = filterCatalog({ ...allDesigns, query: " fl " });
  expect(florida.map(row => row.state)).toEqual(["FL"]);
  expect(florida[0]!.matches).toEqual(florida[0]!.designs);
  expect(matches({ query: "Florida Endless Summer" }).map(d => d.id)).toEqual(["endless-summer"]);
  expect(matches({ query: "haleakala" }).map(d => d.state)).toEqual(["HI"]);
  expect(matches({ query: "don't tread" }).map(d => d.state)).toEqual(["FL", "VA"]);
  expect(matches({ query: "empire-gold" }).map(d => d.state)).toEqual(["NY"]);
  expect(matches({ query: "Texas Lone Star", category: "Standard & previous" }).map(d => d.id)).toContain("lone-star");
  expect(matches({ query: "Virginia Scenic Autumn", category: "Scenic & specialty" }).map(d => d.id)).toEqual(["scenic-autumn"]);
  expect(matches({ query: "blackout", category: "Sports & colleges" })).toEqual([]);
  const blackout = matches({ query: "blackout", category: "Retro & blackout" });
  expect(blackout.map(d => d.state).sort()).toEqual(["IA", "IN", "MN", "WI"]);
});

it("links to state designs without repeating availability counts", () => {
  const progress = render(<Progress browse={() => {}} />);
  expect(progress).toContain(`View all ${totalCount} designs`);
  expect(progress.match(/href="#states"/g)).toHaveLength(PLATE_STATES.length + 1);
  expect(progress).not.toContain("0 planned");
  const html = render(<Catalog filters={allDesigns} setFilters={() => {}} preview={() => {}} />);
  expect(html).not.toContain('aria-label="Design availability"');
  expect(html.match(/<li>/g)).toHaveLength(totalCount);
  expect(html).not.toMatch(/\d+ of \d+ available/);
  expect(html.match(/href="#playground"/g)).toHaveLength(availableCount);
});

it("distinguishes country searches, US codes and international subdivision codes", () => {
  expect(matches({ query: "Canada" })).toHaveLength(13);
  expect(matches({ query: "México" })).toHaveLength(32);
  expect(matches({ query: "CA" }).every(d => d.state === "CA")).toBe(true);
  for (const [query, state] of [
    ["CA-ON", "CA-ON"], ["ca qc", "CA-QC"], ["Québec", "CA-QC"],
    ["MX-BCN", "MX-BCN"], ["cdmx", "MX-CMX"], ["Nuevo Leon", "MX-NLE"],
  ] as const) {
    expect(matches({ query }).map(d => d.state)).toEqual([state]);
  }
});

it("finds both Michigan wildlife issues and separates disabled veteran designs by state", () => {
  expect(matches({ query: "wildlife habitat", category: "Scenic & specialty" }).map(d => d.id))
    .toEqual(["wildlife-habitat", "wildlife-habitat-elk"]);
  expect(matches({ query: "disabled veteran", category: "Military & service" }).map(d => d.state))
    .toEqual(expect.arrayContaining(["MI", "VA"]));
});
