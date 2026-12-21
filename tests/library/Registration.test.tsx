import { expect, it } from "bun:test";
import LicensePlate from "../../src/LicensePlate.js";
import { PLATE_STATES } from "../../src/registry.js";
import { FONT_PROBE_SELECTIONS } from "../../tools/artwork/font-selections.js";
import { renderToStaticMarkup } from "react-dom/server";
import Registration, { cleanRegistration } from "../../src/internal/Registration.js";
import { registrationRuns } from "./registration.js";
import sharp from "sharp";
import { Serial } from "../../src/internal/VariantPlate.js";
import { BARLOW_CONDENSED_500 as face } from "../../src/internal/registrationGlyphs.js";

const run = (text: string, width?: number) =>
  registrationRuns(renderToStaticMarkup(<svg><Registration face={face} text={text} x={500} y={300} fontSize={300} textAnchor="middle" width={width} /></svg>))[0]!;

it("narrows registrations to their width but never stretches them", () => {
  const natural = run("ABC1234");
  expect(natural.right - natural.left).toBeGreaterThan(800);
  expect(run("ABC1234", 600)).toEqual({ text: "ABC1234", left: 200, right: 800 });
  expect(run("A", 600)).toEqual(run("A"));
  expect(run("A").right - run("A").left).toBeLessThan(200);
});

it("draws one outline per character, falling back for unknown glyphs", () => {
  const html = renderToStaticMarkup(<svg><Registration face={face} text="É✓1" x={0} y={0} fontSize={100} /></svg>);
  expect(html.match(/<path /g)).toHaveLength(3);
  expect(cleanRegistration(" ab–12-3 ")).toBe("AB123");
});

it("centers a narrow character without moving the following die in fixed-pitch runs", () => {
  const draw = (text: string) => renderToStaticMarkup(
    <svg><Registration face={face} text={text} x={500} y={380} textAnchor="middle" fontSize={280} fixedPitch /></svg>
  );
  const narrow = draw("W1W");
  const wide = draw("WWW");
  expect(registrationRuns(narrow)[0]!.left).toBe(registrationRuns(wide)[0]!.left);
  const offsets = (html: string) => [...html.matchAll(/<path transform="translate\(([\d.]+) 0\)/g)].map(m => Number(m[1]));
  expect(offsets(narrow)[0]).toBeGreaterThan(offsets(wide)[0]);
  expect(offsets(narrow)[1]).toBe(offsets(wide)[1]);
});

it("keeps the full stroke of a Mexican suffix when adding the embossed shadow", async () => {
  const svg = renderToStaticMarkup(
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1000 500">
      <Serial plate="C" ink="#111" start={852} end={957} top={143} bottom={345} weight={21} />
    </svg>,
  );
  const alpha = (source: string) => sharp(Buffer.from(source)).ensureAlpha().extractChannel(3).raw().toBuffer();
  const [plain, raised] = await Promise.all([alpha(svg.replace(/ filter="[^"]+"/g, "")), alpha(svg)]);
  expect(plain.some(pixel => pixel === 255)).toBe(true);
  expect(plain.some((pixel, index) => pixel === 255 && raised[index]! < 250)).toBe(false);
});

it.each(PLATE_STATES)("draws %s registrations in its selected face", (state) => {
  // Face overrides used for this seven-character sample.
  const overrides: Record<string, string> = {
    IN: "indiana-bridge", IA: "iowa-skyline-base", KY: "kentucky-bluegrass-base", MS: "mississippi-magnolia",
    AL: "alabama-beach", HI: "rainbow-dies", KS: "kansas-serial", MI: "michigan-dies",
    NC: "north-carolina-flight", ND: "north-dakota-serial", NH: "new-hampshire", NM: "new-mexico-turquoise",
    SD: "dakota-dies", WA: "evergreen-dies", WI: "wisconsin-dies", WV: "west-virginia-mountain",
    "CA-NS": "nova-scotia-passenger", "CA-PE": "prince-edward-island",
    "MX-BCS": "mx-bcs-passenger", "MX-CAM": "campeche-passenger", "MX-CMX": "mx-cmx-passenger",
    "MX-GRO": "mx-gro-passenger", "MX-GUA": "mx-gua-passenger", "MX-MIC": "mx-mic-passenger",
    "MX-MOR": "mx-mor-passenger", "MX-NAY": "mx-nay-passenger", "MX-ROO": "mx-roo-passenger",
    "MX-SON": "mx-son-passenger", "MX-VER": "mx-ver-passenger", "MX-ZAC": "mx-zac-passenger",
  };
  const expected = overrides[state] ?? (state.includes("-") ? "rounded-dies"
    : FONT_PROBE_SELECTIONS[`${state.toLowerCase()}-registration`]?.candidate ?? "bebas-neue-400");
  const html = renderToStaticMarkup(<LicensePlate state={state} plate="ABC1234" />);
  const faces = [...html.matchAll(/data-registration="[^"]*" data-face="([^"]+)"/g)].map((match) => match[1]);
  expect(faces.length).toBeGreaterThan(0);
  expect(new Set(faces)).toEqual(new Set([expected]));
});
