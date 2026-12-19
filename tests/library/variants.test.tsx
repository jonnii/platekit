import { expect, it } from "bun:test";
import { renderToStaticMarkup as render } from "react-dom/server";
import { getPlateVariants, LicensePlate, PLATES, PLATE_VARIANT_LOADERS } from "../../src/index.js";
import { registrationRuns } from "./registration.js";

it("keeps Excelsior as the default and falls back within the selected state", () => {
  expect(getPlateVariants("NY")).toEqual(PLATES.NY.variants);
  expect(getPlateVariants("CA")).toEqual([]);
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
