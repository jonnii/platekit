import { expect, it } from "bun:test";
import { renderToStaticMarkup as render } from "react-dom/server";
import { artworkProps, PLATE_METADATA, type ArtworkKey } from "../../tools/artwork/metadata.ts";
import { PLATE_STATES, type PlateLoader, type PlateVariant, getPlateVariants, LicensePlate, PLATES, PLATE_VARIANT_LOADERS } from "../../src/index.js";
import { registrationRuns } from "./registration.js";

it("keeps Excelsior as the default and falls back within the selected state", () => {
  expect(getPlateVariants("NY")).toEqual(PLATES.NY.variants);
  expect(getPlateVariants("AR")).toEqual([]);
  const standard = render(<LicensePlate state="NY" plate="ABC1234" />);
  expect(standard).toContain('data-lettering="EXCELSIOR"');
  expect(render(<LicensePlate state="NY" variant="excelsior" plate="ABC1234" />)).toBe(standard);
  for (const state of ["CA", "Guam"]) {
    expect(render(<LicensePlate state={state} variant="empire-gold" plate="123" />))
      .toBe(render(<LicensePlate state={state} plate="123" />));
  }
});

for (const { id, component: Plate } of PLATES.NY.variants) {
  it(`dispatches and lazy-loads ${id} with the same registration and wrapper behavior`, async () => {
    expect((await PLATE_VARIANT_LOADERS.NY[id]()).default).toBe(Plate);
    const props = { plate: "abc–1234", state: " new YORK ", className: "preview", "aria-label": "NY preview" };
    const html = render(<LicensePlate {...props} variant={id} />);
    expect(html).toBe(render(<Plate {...props} />));
    expect(html).toContain('aria-label="NY preview"');
    expect(html).toContain('class="preview"');
    expect(html).not.toMatch(/ variant=|<image|data-plate-mounting-holes/);
    expect(registrationRuns(html).map(run => run.text)).toEqual(["ABC", "1234"]);
    for (const plate of ["AB***34", "", "A", "CUSTOM12345"]) {
      const runs = registrationRuns(render(<Plate plate={plate} />));
      expect(runs.map(run => run.text).join("")).toBe(plate);
      expect(runs.length).toBe(plate === "AB***34" ? 2 : 1);
      for (const run of runs) {
        expect(run.left).toBeGreaterThanOrEqual(0);
        expect(run.right).toBeLessThanOrEqual(1000);
      }
    }
  });

  it(`scopes ${id} resources per instance and keeps hardware optional`, () => {
    const html = render(<><Plate plate="ABC1234" /><Plate plate="NY" mountingHoles="round" registrationStickerAreas /></>);
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
    expect(new Set(ids).size).toBe(ids.length);
    for (const [, ref] of html.matchAll(/url\(#([^)]+)\)/g)) expect(ids).toContain(ref);
    expect(html.match(/data-plate-mounting-holes="round"/g)).toHaveLength(1);
    expect(html).not.toMatch(/data-plate-registration-sticker-area|registrationStickerAreas=/);
  });
}

it("selects the distinct historical New York bases by name", () => {
  expect(render(<LicensePlate state="NY" variant="empire-gold" plate="ABC1234" />)).toContain('data-lettering="EMPIRE STATE"');
  expect(render(<LicensePlate state="NY" variant="empire-blue-and-white" plate="ABC1234" />)).toContain('data-lettering="THE EMPIRE STATE"');
});

it("keeps the printed emblems between registration groups on previous issues", () => {
  for (const [state, variant, plate, groups] of [
    ["TX", "lone-star", "AB1C234", ["AB1", "C234"]],
    ["WY", "green-river-lakes", "1234A", ["1", "234A"]],
    ["WY", "tetons", "121234", ["12", "1234"]],
  ] as const) {
    const runs = registrationRuns(render(<LicensePlate state={state} variant={variant} plate={plate} />));
    expect(runs.map(run => run.text)).toEqual([...groups]);
    expect(runs[0].right).toBeLessThan(runs[1].left);
  }
});

it("keeps the Oregon Wine Country program code separate from editable digits", () => {
  const html = render(<LicensePlate state="OR" variant="wine-country" plate="12345" />);
  expect(html).toContain(">W</text>");
  expect(html).toContain(">C</text>");
  expect(registrationRuns(html).map(run => run.text)).toEqual(["12345"]);
});

it("prints a supplied county only on Florida's county plate", () => {
  const plate = "ABC123";
  const blank = render(<LicensePlate state="FL" plate={plate} variant="county" />);
  expect(blank).not.toMatch(/SUNSHINE STATE|COUNTY|countyName/i);
  expect(render(<LicensePlate state="FL" plate={plate} variant="county" countyName="  " />)).toBe(blank);
  const named = render(<LicensePlate state=" florida " plate={plate} variant="county" countyName="  Miami-Dade " />);
  expect(named).toContain(">MIAMI-DADE</text>");
  expect(named).not.toMatch(/countyName/i);
  for (const state of ["FL", "UT", "Guam"]) {
    const props = { state, plate, variant: "in-god-we-trust" } as const;
    expect(render(<LicensePlate {...props} countyName="Orange" />)).toBe(render(<LicensePlate {...props} />));
  }
});

for (const code of PLATE_STATES) {
  const designs = getPlateVariants(code);
  if (!designs.length) continue;
  const loaders: Partial<Record<PlateVariant, PlateLoader>> = PLATE_VARIANT_LOADERS[code as keyof typeof PLATE_VARIANT_LOADERS];
  it(`keeps the default and loaders in sync for ${code}`, () => {
    expect(designs[0]!.component).toBe(PLATES[code].component);
    expect(Object.keys(loaders).sort()).toEqual(designs.map(d => d.id).sort());
    const plate = "AB123";
    expect(render(<LicensePlate state={code} plate={plate} variant={designs[0]!.id} />))
      .toBe(render(<LicensePlate state={code} plate={plate} />));
  });
  for (const { id, component: Plate } of designs.slice(1)) {
    it(`renders ${code}/${id} through its loader, direct import and dispatcher`, async () => {
      const key = `${code}-${id.toUpperCase()}` as ArtworkKey;
      expect(artworkProps(key)).toEqual({ state: code, variant: id });
      expect((await loaders[id]!()).default).toBe(Plate);
      const props = { plate: PLATE_METADATA[key].sample, state: " " + PLATES[code].name.toLowerCase() + " ", className: "sample", "aria-label": "Example" };
      const html = render(<LicensePlate {...props} variant={id} />);
      expect(html).toBe(render(<Plate {...props} />));
      expect(html).toContain('class="sample"');
      expect(html).toContain('aria-label="Example"');
      expect(html).not.toMatch(/<image| variant=|data-plate-mounting-holes|data-plate-registration-sticker-area/);
      for (const plate of [props.plate, "a–b** 12", "A", "", "CUSTOM12345"]) {
        const runs = registrationRuns(render(<Plate plate={plate} />));
        expect(runs.map(run => run.text).join("")).toBe(plate.replace(/[– ]/g, "").toUpperCase());
        for (const run of runs) {
          expect(run.left).toBeGreaterThanOrEqual(0);
          expect(run.right).toBeLessThanOrEqual(1000);
        }
      }
      const pair = render(<><Plate plate={props.plate} /><Plate plate={props.plate} registrationStickerAreas mountingHoles /></>);
      const ids = [...pair.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
      expect(new Set(ids).size).toBe(ids.length);
      for (const [, ref] of pair.matchAll(/(?:url\(#|href="#)([^")]+)/g)) expect(ids).toContain(ref);
      expect(pair.match(/data-plate-mounting-holes="slots"/g)).toHaveLength(1);
      expect(pair).not.toContain("registrationStickerAreas=");
    });
  }
}

it("reserves the printed center emblems even for short and custom registrations", () => {
  for (const [state, variant] of [
    ["FL", "sea-turtles"], ["VA", "great-seal"], ["CO", "collector-series"], ["CO", "columbine"], ["CO", "150th-13-plus"],
  ] as const) {
    for (const plate of ["A", "AB", "ABC", "ABCD", "AB12", "ABC123", "CUSTOM12345"]) {
      const runs = registrationRuns(render(<LicensePlate state={state} plate={plate} variant={variant} />));
      expect(runs.map(run => run.text).join("")).toBe(plate);
      expect(runs.every(run => run.right <= 400 || run.left >= 600)).toBe(true);
    }
  }
});

it("groups a seven-character Ohio registration after the third character", () => {
  for (const variant of ["ohio-pride", "beautiful-ohio"] as const) {
    const runs = registrationRuns(render(<LicensePlate state="OH" variant={variant} plate="ABC-1234" />));
    expect(runs.map(run => run.text)).toEqual(["ABC", "1234"]);
  }
});

it("leaves space for Delicate Arch and the manatee on custom registrations", () => {
  for (const [state, variant, left, right] of [
    ["UT", "centennial", 440, 560],
    ["FL", "save-the-manatee", 400, 600],
  ] as const) {
    for (const plate of ["A", "B-2", "aBC–123", "CUSTOM12345"]) {
      const runs = registrationRuns(render(<LicensePlate state={state} variant={variant} plate={plate} />));
      expect(runs.every(run => run.right <= left || run.left >= right)).toBe(true);
      if (plate === "aBC–123") expect(runs.map(run => run.text)).toEqual(["ABC", "123"]);
    }
  }
});

it("keeps Chesapeake Bay's CM outside the editable registration", () => {
  const html = render(<LicensePlate state="MD" variant="chesapeake-bay" plate="A-12345" registrationStickerAreas />);
  expect(html).toContain('data-lettering="CM"');
  expect(html.match(/data-plate-registration-sticker-area/g)).toHaveLength(2);
  const runs = registrationRuns(html);
  expect(runs.map(run => run.text)).toEqual(["A12345"]);
  expect(runs[0]!.right).toBeLessThan(850);
});

it("keeps Virginia's stacked DV separate from the editable serial and Michigan's DV in it", () => {
  const va = render(<LicensePlate state="VA" variant="disabled-veteran" plate="12345" registrationStickerAreas />);
  expect(va).toContain('data-lettering="DV"');
  expect(va.match(/data-plate-registration-sticker-area/g)).toHaveLength(2);
  expect(registrationRuns(va).map(run => run.text)).toEqual(["12345"]);
  const mi = render(<LicensePlate state="MI" variant="disabled-veteran" plate="DV1234A" registrationStickerAreas />);
  expect(registrationRuns(mi).map(run => run.text)).toEqual(["DV1234A"]);
  expect(mi).not.toContain("data-plate-registration-sticker-area");
});
