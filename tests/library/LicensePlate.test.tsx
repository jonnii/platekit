import { describe, expect, it } from "bun:test";
import React from "react";
import { renderToString } from "react-dom/server";
import { BASELINE_PLATE_STATES } from "../../tools/artwork/profiles/initial-states.js";
import { PLATES } from "../../src/registry.js";
import { ARTWORK_KEYS } from "../../tools/artwork/metadata";
import { PLATE_REFERENCES } from "../../tools/artwork/references";
import LicensePlate from "../../src/LicensePlate.js";
import { registrationRuns } from "./registration.js";

describe("LicensePlate component", () => {
  it("renders plate and state into markup", () => {
    const html = renderToString(
      <LicensePlate plate="ABC123" state="CA" />
    );

    expect(html).toContain("ABC123");
    expect(html).toContain("CA");
    expect(html).toContain("aria-label=\"License plate ABC123 from CA\"");
  });

  it("renders Florida variant with split and wordmark", () => {
    const html = renderToString(
      <LicensePlate plate="ABC123" state="FL" />
    );
    expect(html).toContain("Florida");
    expect(html.toLowerCase()).toContain("sunshine state");
    // Split into letters and digits should appear
    expect(html).toContain("ABC");
    expect(html).toContain("123");
  });

  it("renders Texas classic variant with TEXAS wordmark and motto", () => {
    const html = renderToString(
      <LicensePlate plate="CL4SS1C" state="TX" />
    );
    expect(html).toContain("TEXAS");
    expect(html.toLowerCase()).toContain("the lone star state");
    expect(html).toContain("CL4SS1C");
  });

  it.each([
    ...BASELINE_PLATE_STATES.map((code) => [code, PLATES[code].name]),
    ["NV", "Nevada"],
    ["MT", "Montana"],
    ["MI", "Michigan"],
    ["LA", "Louisiana"],
    ["PA", "Pennsylvania"],
    ["TX", "Texas"],
    ["MO", "Missouri"],
    ["CA", "California"],
    ["FL", "Florida"],
    ["GA", "Georgia"],
    ["MD", "Maryland"],
    ["OH", "Ohio"],
    ["IL", "Illinois"],
    ["NJ", "New Jersey"],
    ["NY", "New York"],
  ])("keeps %s SVG resources unique when multiple plates share a page", (state, name) => {
    const html = renderToString(
      <>
        <LicensePlate plate="abc–1234" state={state} />
        <LicensePlate plate={`${state}*99X`} state={name} />
      </>
    );
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
    const references = [
      ...[...html.matchAll(/url\(#([^)]+)\)/g)].map((match) => match[1]),
      ...[...html.matchAll(/\bhref="#([^"]+)"/g)].map((match) => match[1]),
    ];
    expect(ids.length).toBeGreaterThan(0);
    expect(new Set(ids).size).toBe(ids.length);
    for (const reference of references) expect(ids).toContain(reference);
    const visibleText = registrationRuns(html).map((run) => run.text).join("");
    expect(visibleText).toContain("ABC1234");
    expect(visibleText).toContain(`${state}*99X`);
  });
  it.each(["AK", "AR", "DC", "MN", "MS", "NM", "OK", "OR", "TN"])("keeps long %s registrations split around fixed artwork", (state) => {
    const html = renderToString(<LicensePlate plate="custom–12345" state={state} />);
    expect(registrationRuns(html).map((run) => run.text)).toEqual(["CUSTOM", "12345"]);
  });

  it.each([["TN", 368.5, 503.5], ["MN", 459, 548], ["AK", 431, 567], ["OR", 375, 625]] as const)("reserves the %s symbol for every supported sample", (state, leftEdge, rightEdge) => {
    for (const plate of ["ABC123", `${state}*99X`, "CUSTOM12345"]) {
      const html = renderToString(<LicensePlate plate={plate} state={state} />);
      const parts = registrationRuns(html);
      expect(parts).toHaveLength(2);
      expect(parts[0]!.right).toBeLessThan(leftEdge);
      expect(parts[1]!.left).toBeGreaterThan(rightEdge);
    }
  });

  it("provides nationwide custom dispatch and references", () => {
    const codes = Object.keys(PLATES);
    expect(codes.filter(code => /^[A-Z]{2}$/.test(code))).toHaveLength(51);
    expect(codes.filter(code => /^CA-[A-Z]{2}$/.test(code))).toHaveLength(13);
    expect(codes.filter(code => /^MX-[A-Z]{3}$/.test(code))).toHaveLength(32);
    expect(PLATE_REFERENCES.map(ref => ref.state).sort()).toEqual([...ARTWORK_KEYS].sort());
    for (const code of BASELINE_PLATE_STATES) {
      const ref = PLATE_REFERENCES.find((entry) => entry.state === code);
      expect(ref).toBeDefined();
      expect(ref!.samples.some((sample) => sample.includes("*"))).toBe(true);
      expect(ref!.samples.some((sample) => sample.length > 8)).toBe(true);
      const html = renderToString(<LicensePlate plate="custom–12345" state={code.toLowerCase()} />);
      const lettering = registrationRuns(html).map((run) => run.text).join("");
      expect(lettering).toContain("CUSTOM12345");
      expect(html).not.toContain("<image");
    }
  });

  it("falls back to a generic plate for an unrecognised jurisdiction", () => {
    const html = renderToString(<LicensePlate plate="ABC123" state="Guam" />);

    expect(html).toContain("ABC123");
    expect(html).toContain("GUAM");
    expect(html).toContain('aria-label="License plate ABC123 from Guam"');
  });

});

it("dispatches North American names and codes without changing California", () => {
  for (const [code, alias] of [
    ["CA", "California"], ["CA-ON", " ca-on "], ["CA-QC", "Quebec"], ["CA-QC", " québec "],
    ["MX-NLE", "nuevo leon"], ["MX-BCN", "Baja California"], ["MX-CMX", "Ciudad de México"],
    ["MX-CMX", "CDMX"], ["MX-MEX", "Estado de Mexico"],
  ] as const) {
    const Plate = PLATES[code].component;
    expect(renderToString(<LicensePlate state={alias} plate="ABC123" />))
      .toBe(renderToString(<Plate state={alias} plate="ABC123" />));
  }
});

it("groups canonical Mexican registrations and preserves custom lettering", () => {
  const groups = (state: string, plate: string) =>
    registrationRuns(renderToString(<LicensePlate state={state} plate={plate} />)).map(run => run.text);
  expect(groups("MX-BCN", "buu-971-a")).toEqual(["BUU", "971", "A"]);
  expect(groups("MX-CMX", "F72 BSE")).toEqual(["F72", "BSE"]);
  expect(groups("MX-CHH", "PLATEKIT")).toEqual(["PLATEKIT"]);
  expect(groups("MX-SON", "X")).toEqual(["X"]);
});
