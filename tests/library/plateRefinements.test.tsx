import { describe, expect, it } from "bun:test";
import { renderToString } from "react-dom/server";
import BaselinePlate from "../../src/internal/BaselinePlate.js";
import { BEBAS_NEUE_400 } from "../../src/internal/registrationGlyphs.js";
import LicensePlate from "../../src/LicensePlate.js";
import * as WORDMARKS from "../../src/internal/wordmarks.js";
import { registrationRuns } from "./registration.js";

describe("refined plate lettering", () => {
  it.each(["CA", "FL"])("scopes the reflective field and raised ink to each %s instance", state => {
    const html = renderToString(<><LicensePlate state={state} plate="ABC234" /><LicensePlate state={state} plate="1ABC234" /></>);
    const ids = new Set<string>();
    for (const [svg] of html.matchAll(/<svg\b[\s\S]*?<\/svg>/g)) {
      for (const resource of [/filter="url\(#([^)]+)\)"/, /fill="url\(#([^)]+)\)"/]) {
        const id = svg.match(resource)?.[1];
        expect(id).toBeTruthy();
        expect(svg).toContain(`id="${id}"`);
        expect(ids.has(id!)).toBe(false);
        ids.add(id!);
      }
    }
    expect(ids.size).toBe(4);
  });

  it("keeps each Florida die in its own slot, clear of the citrus", () => {
    for (const plate of ["ABCDEF", "GHIJKL", "MNOPQR", "STUVWX", "YZ0123", "456789", "ZO**99"]) {
      const html = renderToString(<LicensePlate plate={plate} state="FL" />);
      const runs = registrationRuns(html);
      expect(runs.map(run => run.text)).toEqual([plate.slice(0, 3), plate.slice(3)]);
      expect(runs[0]!.left).toBeGreaterThanOrEqual(40);
      expect(runs[0]!.right).toBeLessThan(400);
      expect(runs[1]!.left).toBeGreaterThan(615);
      expect(runs[1]!.right).toBeLessThanOrEqual(960);
      expect(html.match(/data-face="florida-dies"/g)).toHaveLength(2);
    }
  });

  it("retains both Florida inscriptions on blank and custom plates", () => {
    for (const plate of ["", "A", "custom–12345"]) {
      const html = renderToString(<LicensePlate plate={plate} state="FL" />);
      expect(html).toContain('data-lettering="MYFLORIDA.COM"');
      expect(html).toContain('data-lettering="SUNSHINE STATE"');
      const runs = registrationRuns(html);
      expect(runs).toHaveLength(1);
      expect(runs[0]!.left + runs[0]!.right).toBeCloseTo(1000);
    }
  });

  it("allows spaced mottos without changing the existing automatic width", () => {
    const props = { plate: "ABC123", state: "TN", name: "Tennessee", registrationFace: BEBAS_NEUE_400, colors: ["#fff"], heading: "TENNESSEE", footer: "MOTTO", footerStyle: { size: 20 } };
    const automatic = renderToString(<BaselinePlate {...props} />);
    const spaced = renderToString(<BaselinePlate {...props} footerStyle={{ size: 20, length: 300 }} />);
    expect(automatic).toMatch(/textLength="64"[^>]*>MOTTO</);
    expect(spaced).toMatch(/textLength="300"[^>]*>MOTTO</);
  });

  it.each(["ABC123", "MS*99X", "custom–12345"])("keeps %s clear of Mississippi's magnolia", (plate) => {
    const html = renderToString(<LicensePlate plate={plate} state="MS" />);
    const groups = registrationRuns(html);
    expect(groups).toHaveLength(2);
    expect(groups[0]!.left).toBeGreaterThanOrEqual(40);
    expect(groups[1]!.right).toBeLessThanOrEqual(960);
    expect(groups[0]!.right).toBeLessThan(394);
    expect(groups[1]!.left).toBeGreaterThan(608);
  });

  it("keeps Tennessee's longest groups inside its inset rim", () => {
    const html = renderToString(<LicensePlate plate="CUSTOM12345" state="TN" />);
    for (const { left, right } of registrationRuns(html)) {
      expect(left).toBeGreaterThanOrEqual(48);
      expect(right).toBeLessThanOrEqual(952);
    }
  });

  it("bounds Nevada's custom serials and preserves anonymization", () => {
    for (const [plate, cleaned] of [["custom–123456789", "CUSTOM123456789"], ["NV*–99X7", "NV*99X7"]]) {
      const html = renderToString(<LicensePlate plate={plate} state="NV" />);
      const serial = registrationRuns(html).find((run) => run.text === cleaned)!;
      expect(serial).toBeDefined();
      expect(serial.right - serial.left).toBeLessThanOrEqual(880);
      expect((serial.left + serial.right) / 2).toBeCloseTo(500, 0);
    }
  });
});

describe("adopted wordmarks", () => {
  it.each(["", "ABC1234", "GA*99X", "custom–12345"])("keeps both Georgia inscriptions on the orchard plate with %s", (plate) => {
    const html = renderToString(<LicensePlate plate={plate} state="GA" />);
    expect([...html.matchAll(/data-lettering="([^"]+)" data-face="traced"/g)].map(match => match[1])).toEqual([
      "Peach State", "GEORGIA",
    ]);
    expect(registrationRuns(html).map(run => run.text).join("")).toBe(plate.toUpperCase().replace("–", ""));
  });

  it.each(["", "999AAA", "SC*99X", "A", "custom–12345"])("preserves South Carolina's three inscriptions with %s", (plate) => {
    const html = renderToString(<LicensePlate plate={plate} state="SC" />);
    expect([...html.matchAll(/data-lettering="([^"]+)" data-face="traced"/g)].map(match => match[1])).toEqual([
      "LIBERTY", "Where the Revolutionary War Was Won", "South Carolina",
    ]);
    const [run] = registrationRuns(html);
    expect(run!.text).toBe(plate.toUpperCase().replace("–", ""));
    expect(run!.left).toBeGreaterThan(260);
    expect(run!.right).toBeLessThanOrEqual(960);
  });

  it.each([["LA", "Louisiana"], ["MD", "Maryland"]])("keeps the full traced %s name independent of registration", (state, name) => {
    for (const plate of ["", "AB*123", "custom–12345"]) {
      const html = renderToString(<LicensePlate plate={plate} state={state} />);
      expect(html.match(/data-lettering="[^"]*" data-face="traced"/g)).toEqual([
        `data-lettering="${name}" data-face="traced"`,
      ]);
    }
  });

  it.each(["123ABC", "LA*99X", "868 HDM"])("leaves a gap for the pelican on %s", (plate) => {
    const html = renderToString(<LicensePlate plate={plate} state="LA" />);
    const runs = registrationRuns(html);
    expect(runs.map(run => run.text.length)).toEqual([3, 3]);
    expect(runs[1]!.left - runs[0]!.right).toBeGreaterThan(130);
  });

  it.each(Object.entries(WORDMARKS))("draws %s as an outline, not live text", (key, run) => {
    const html = renderToString(<LicensePlate plate="ABC123" state={key.slice(0, 2)} />);
    expect(html).toContain(`data-lettering="${run.text}"`);
    expect([...html.matchAll(/<text\b[^>]*>([^<]*)<\/text>/g)].map((match) => match[1])).not.toContain(run.text);
  });
});
