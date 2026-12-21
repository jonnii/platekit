import { describe, expect, it } from "bun:test";
import { renderToString } from "react-dom/server";
import BaselinePlate from "../../src/internal/BaselinePlate.js";
import { BEBAS_NEUE_400 } from "../../src/internal/registrationGlyphs.js";
import LicensePlate from "../../src/LicensePlate.js";
import * as WORDMARKS from "../../src/internal/wordmarks.js";
import { registrationRuns } from "./registration.js";

describe("refined plate lettering", () => {
  it.each([
    ["AZ", "route-66", "route–6*", "arizona-route-66"],
    ["OH", "ohio-pride", "gdf–41*2", "ohio-pride"],
    ["CA", "script", "6fq–f*79", "california-script"],
    ["CA", "sesquicentennial", "4ne–a4*8", "california-sesquicentennial"],
    ["CA", "blue", "00*–zzz", "california-blue"],
    ["VA", "horse-enthusiast", "sam–p*e", "virginia-chesapeake-bay"],
    ["VA", "wallops", "sam–p*e", "virginia-chesapeake-bay"],
    ["VA", "marine-corps", "sam–p*e", "virginia-chesapeake-bay"],
    ["VA", "armed-forces", "sam–p*e", "virginia-chesapeake-bay"],
    ["NJ", "animal-friendly", "00–0*", "new-jersey-animal-friendly"],
    ["OR", "wine-country", "00–0*0", "oregon-specialty"],
    ["OR", "salmon", "00–0*0", "oregon-specialty"],
    ["OR", "cultural-trust", "00–0*0", "oregon-specialty"],
    ["HI", "volcanoes", "ny–9*3", "hawaii-volcanoes-dies"],
    ["VA", "disabled-veteran", "pl*–123", "virginia-chesapeake-bay"],
    ["CT", "preserve-the-sound", "630–m*j", "connecticut-sound"],
    ["MA", "massachusetts-250", "5*0", "massachusetts-250"],
    ["ME", "no-tree", "new–12*3", "maine-no-tree"],
    ["ME", "pine-tree", "new–1*3", "maine-pine-tree"],
    ["NC", "first-in-freedom", "abc–12*3", "north-carolina-specialty"],
    ["NC", "national-and-state-motto", "obx–12*34", "north-carolina-specialty"],
    ["CO", "columbine", "0*0–xxx", "colorado-columbine"],
    ["MD", "chesapeake-bay", "33*–08", "maryland-bay"],
    ["MN", "loon", "az–0*0", "minnesota-loon"],
    ["UT", "greatest-snow", "d60–9*v", "utah-snow"],
    ["IN", "in-god-we-trust", "2*–45", "indiana-trust"],
    ["IA", "skyline", "hd*–583", "iowa-skyline"],
    ["KY", "unbridled-spirit", "9*4–vhb", "kentucky-bluegrass"],
    ["NV", "silver-state", "c*0–728", "nevada-silver-state"],
    ["NV", "blue", "46*–alf", "nevada-blue"],
    ["IN", "blackout", "new–pl*", "indiana-blackout"],
    ["VA", "animal-friendly", "sam–p*e", "virginia-chesapeake-bay"],
    ["VA", "butterfly-heritage", "sam–p*e", "virginia-chesapeake-bay"],
    ["VA", "scenic", "sam–p*e", "virginia-chesapeake-bay"],
    ["VA", "chesapeake-bay", "sam–p*e", "virginia-chesapeake-bay"],
    ["MS", "gold-seal", "hac–93*3", "mississippi-gold"],
    ["LA", "bicentennial", "wqg–0*9", "louisiana-bicentennial"],
    ["WY", "green-river-lakes", "2–4*3c", "wyoming-lakes"],
    ["SD", "rushmore-gold", "1dj–0*6", "rushmore-gold"],
    ["MI", "water-wonderland", "sa–m*le", "michigan-wonderland"],
    ["MI", "water-winter-wonderland", "sa–m*le", "michigan-wonderland"],
    ["UT", "historic-black-white", "000–0*a", "utah-historic"],
    ["TX", "black-white-premium", "lgh–ts*r", "texas-premium"],
    ["NM", "yellow", "00*–aaa", "new-mexico-yellow"],
    ["NM", "chile", "aaa–a*0", "new-mexico-chile"],
    ["CO", "green", "xxx–x0*", "colorado-historical-green"],
    ["CO", "black", "xxx–x0*", "colorado-historical"],
    ["CO", "blue", "xxx–x0*", "colorado-historical"],
    ["CO", "red", "xxx–x0*", "colorado-historical"],
    ["CA", "legacy-1960s", "sam–12*", "california-legacy"],
    ["MI", "lions", "sa–m*l", "michigan-sports"],
    ["MI", "tigers", "sa–m*l", "michigan-sports"],
    ["WA", "western-washington", "sm–p*", "western-washington"],
    ["NE", "sower", "wiz–9*8", "nebraska-sower"],
    ["CA", "yosemite", "6–c", "yosemite"],
    ["NV", "lake-tahoe", "lt–0*3", "tahoe"],
    ["SD", "rushmore-blue", "1bc k40", "rushmore-blue"],
    ["WA", "pets", "sm–pl*", "washington-pets"],
    ["MN", "deer", "6aa–0*0", "minnesota-deer"],
    ["OR", "pollinators", "00–0*0", "oregon-scenic"],
    ["OR", "watch-for-wildlife", "00–0*0", "oregon-scenic"],
    ["MN", "moose", "aaa–0*0", "minnesota-habitat"],
    ["MS", "guitar", "hjc–1*7", "mississippi-blues"],
    ["NJ", "liberty-state-park", "sa–m*", "liberty-park"],
    ["NV", "conserve-wildlife", "0*00", "wildlife"],
    ["AZ", "cardinals", "0*0–000", "arizona-cardinals"],
    ["AZ", "diamondbacks", "0*0–000", "arizona-specialty"],
    ["AZ", "education", "az–0*234", "arizona-specialty"],
    ["AZ", "pet-friendly", "az–0*23", "arizona-specialty"],
  ] as const)("preserves custom and masked registrations on %s %s", (state, variant, sample, face) => {
    for (const plate of [sample, "0", "I", "", "ab/**12", "custom–123456789"]) {
      const html = renderToString(<LicensePlate state={state} variant={variant} plate={plate} />);
      const runs = registrationRuns(html);
      expect(runs.map(run => run.text).join("")).toBe(plate.replace(/[ –-]/g, "").toUpperCase());
      for (const run of runs) {
        expect(run.left).toBeGreaterThanOrEqual(40);
        expect(run.right).toBeLessThanOrEqual(960);
      }
      if (plate === sample) expect(html).toContain(`data-face="${face}"`);
      if (variant === "rushmore-blue" && plate === sample) {
        expect(runs.map(run => run.text)).toEqual(["1BC", "K40"]);
        expect(runs[0].right).toBeLessThan(runs[1].left);
      }
    }
  });

  it.each([
    ["CT", "preserve-the-sound", "630–mpj", "630", "MPJ"],
    ["CT", "preserve-the-sound", "abc–1*", "ABC", "1*"],
    ["DE", "black-porcelain", "77-970", "77", "970"],
    ["DE", "black-porcelain", "123–45*", "123", "45*"],
    ["NJ", "blue", "126-vwz", "126", "VWZ"],
    ["MN", "blackout", "aaa–00*", "AAA", "00*"],
    ["NM", "yellow", "00*–aaa", "00*", "AAA"],
    ["TX", "panoramic", "b01–b*b", "B01", "B*B"],
    ["VA", "dont-tread-on-me", "sam-ple", "SAM", "PLE"],
    ["CO", "columbine", "012–x*z", "012", "X*Z"],
    ["CO", "collector-series", "12*–xyz", "12*", "XYZ"],
    ["UT", "greatest-snow", "a34–5b*", "A34", "5B*"],
    ["WY", "green-river-lakes", "2–46*c", "2", "46*C"],
    ["WY", "tetons", "22–43*6", "22", "43*6"],
  ] as const)("keeps %s %s groups clear of the separator for %s", (state, variant, plate, left, right) => {
    const runs = registrationRuns(renderToString(<LicensePlate state={state} variant={variant} plate={plate} />));
    expect(runs.map(run => run.text)).toEqual([left, right]);
    expect(runs[1].left - runs[0].right).toBeGreaterThan(30);
  });

  it.each([
    ["shore-to-please", "SAMP", "SA"],
    ["animal-friendly", "0000", "IM"],
  ] as const)("keeps the NJ %s code separate from the variable registration", (variant, sample, code) => {
    for (const plate of [sample, "A", "AB***12345", ""]) {
      const html = renderToString(<LicensePlate state="NJ" variant={variant} plate={plate} />);
      const letters = Array.from(html.matchAll(/<text [^>]*>([A-Z])<\/text>/g), match => match[1]);
      expect(letters.join("")).toBe(code);
      const runs = registrationRuns(html);
      expect(runs.map(run => run.text).join("")).toBe(plate);
      for (const run of runs) expect(run.left).toBeGreaterThan(420);
    }
  });

  it("keeps short turquoise registrations clear of the Zia sun", () => {
    for (const plate of ["A", "AB", "ABC", "ABCD"]) {
      const html = renderToString(<LicensePlate state="NM" plate={plate} />);
      const runs = registrationRuns(html);
      expect(runs.map(run => run.text).join("")).toBe(plate);
      expect(runs[0]!.right).toBeLessThan(390);
      if (plate.length > 1) expect(runs[1]!.left).toBeGreaterThan(610);
    }
  });

  it.each(["army-veteran", "donate-life", "central-michigan", "disabled-veteran"] as const)(
    "keeps Michigan %s hardware optional and the serial editable",
    variant => {
      for (const plate of ["A", "SAMP*", "ABC/1234", ""]) {
        const html = renderToString(<LicensePlate state="MI" variant={variant} plate={plate} />);
        expect(registrationRuns(html).map(run => run.text).join("")).toBe(plate);
        expect(html).not.toContain("data-plate-registration-sticker-area");
      }
      const withTab = renderToString(<LicensePlate state="MI" variant={variant} plate="SAMPL" registrationStickerAreas />);
      expect(withTab.includes("data-plate-registration-sticker-area")).toBe(variant !== "disabled-veteran");
    },
  );

  it.each([
    ["GA", "america-250", "abc–12*", "georgia-america-250"],
    ["MA", "green", "123–a*c", "massachusetts-green"],
  ] as const)("fits the wide registration area on %s %s", (state, variant, sample, face) => {
    for (const plate of [sample, "0", "", "ABC–123456789"]) {
      const html = renderToString(<LicensePlate state={state} variant={variant} plate={plate} />);
      const runs = registrationRuns(html);
      expect(runs.map(run => run.text).join("")).toBe(plate.replace("–", "").toUpperCase());
      if (plate === sample) expect(html).toContain(`data-face="${face}"`);
      for (const run of runs) {
        expect(run.left).toBeGreaterThanOrEqual(30);
        expect(run.right).toBeLessThanOrEqual(980);
      }
    }
  });

  it.each(["IN", "IA", "KY"] as const)("keeps the center gap on seven-character %s registrations", state => {
    for (const plate of ["new–1*23", "wide", "custom–12345678"]) {
      const runs = registrationRuns(renderToString(<LicensePlate state={state} plate={plate} />));
      expect(runs.map(run => run.text).join("")).toBe(plate.replace("–", "").toUpperCase());
      if (plate === "new–1*23") {
        expect(runs.map(run => run.text)).toEqual(["NEW", "1*23"]);
        expect(runs[0].right).toBeLessThan(runs[1].left);
      }
      for (const run of runs) {
        expect(run.left).toBeGreaterThanOrEqual(40);
        expect(run.right).toBeLessThanOrEqual(960);
      }
    }
  });

  it("separates six-character Indiana Blackout plates into two groups", () => {
    const runs = (plate: string) => registrationRuns(renderToString(<LicensePlate state="IN" variant="blackout" plate={plate} />));
    const grouped = runs("ab*–123");
    expect(grouped.map(run => run.text)).toEqual(["AB*", "123"]);
    expect(grouped[1].left - grouped[0].right).toBeGreaterThan(60);
    expect(runs("NEW")).toHaveLength(1);
    expect(runs("CUSTOM1")).toHaveLength(1);
  });

  it.each([
    ["national-parks", "NP"],
    ["bald-eagle", "WW"],
    ["lighthouses", "LH"],
  ] as const)("keeps Washington %s program letters separate from the editable serial", (variant, code) => {
    for (const plate of ["", "SMPLE", "sm–pl*", "1", "ab/**12", "ABC*123456"]) {
      const html = renderToString(<LicensePlate state="WA" variant={variant} plate={plate} />);
      const runs = registrationRuns(html);
      expect(runs.map(run => run.text).join("")).toBe(plate.replace("–", "").toUpperCase());
      expect(html).toContain('data-face="washington-specialty"');
      for (const run of runs) {
        expect(run.left).toBeGreaterThan(320);
        expect(run.right).toBeLessThan(990);
      }
      const letters = Array.from(html.matchAll(/<text [^>]*>([A-Z])<\/text>/g), match => match[1]);
      expect(letters.join("")).toBe(code);
    }
  });

  it.each([
    "panther", "springs", "sea-turtles", "florida-state",
    "wildflower", "save-the-manatee", "state-parks", "dont-tread-on-me", "tampa-bay-buccaneers",
  ] as const)(
    "uses Florida dies and preserves punctuation on the %s specialty plate", variant => {
      const stamped = renderToString(<LicensePlate state="FL" variant={variant} plate="sm*–123" />);
      const custom = renderToString(<LicensePlate state="FL" variant={variant} plate="a/b–12" />);
      expect(stamped).toContain('data-face="florida-dies"');
      expect(registrationRuns(stamped).map(run => run.text).join("")).toBe("SM*123");
      expect(custom).not.toContain('data-face="florida-dies"');
      expect(registrationRuns(custom).map(run => run.text).join("")).toBe("A/B12");
    },
  );

  it.each([
    ["CA", "yosemite", "6–c", 220, 780],
    ["CA", "yosemite", "a*", 220, 780],
    ["CA", "yosemite", "ABC1234", 418, 582],
    ["NE", "sower", "WIZ988", 440, 559],
    ["NE", "sower", "custom–12345", 440, 559],
  ] as const)("keeps %s %s registration %s clear of the center artwork", (state, variant, plate, left, right) => {
    const runs = registrationRuns(renderToString(<LicensePlate state={state} variant={variant} plate={plate} />));
    expect(runs).toHaveLength(2);
    expect(runs[0].right).toBeLessThanOrEqual(left);
    expect(runs[1].left).toBeGreaterThanOrEqual(right);
  });

  it.each(["lions", "tigers"] as const)("keeps Michigan %s registrations clear of the team logo", variant => {
    for (const plate of ["SAMPL", "AB12C", "A", "AB***", "CUSTOM12345"]) {
      const runs = registrationRuns(renderToString(<LicensePlate state="MI" variant={variant} plate={plate} />));
      expect(runs).toHaveLength(1);
      expect(runs[0].left).toBeGreaterThan(285);
      expect(runs[0].right).toBeLessThan(880);
    }
  });

  it("keeps Cardinals registrations between the bird and the right edge of the printed panel", () => {
    for (const plate of ["000000", "ABC123", "A", "AZ*1", "AB***34", "CUSTOM12345", "A/B", ""]) {
      const html = renderToString(<LicensePlate state="AZ" variant="cardinals" plate={plate} />);
      const runs = registrationRuns(html);
      expect(runs.map(run => run.text).join("")).toBe(plate);
      for (const run of runs) {
        expect(run.left).toBeGreaterThan(280);
        expect(run.right).toBeLessThan(950);
      }
    }
  });

  it.each([
    ["MS", "gold-seal", "HAC9373", "HAC", "9373", 375, 510],
    ["MS", "gold-seal", "abc–123", "ABC", "123", 375, 510],
    ["WY", "green-river-lakes", "2463C", "2", "463C", 165, 425],
    ["WY", "green-river-lakes", "10–AB*D", "10", "AB*D", 165, 425],
    ["SD", "rushmore-gold", "1DJ016", "1DJ", "016", 470, 510],
  ] as const)("splits %s %s registration %s around the artwork", (state, variant, plate, first, last, left, right) => {
    const runs = registrationRuns(renderToString(<LicensePlate state={state} variant={variant} plate={plate} />));
    expect(runs.map(run => run.text)).toEqual([first, last]);
    expect(runs[0].right).toBeLessThan(left);
    expect(runs[1].left).toBeGreaterThan(right);
  });

  it("keeps the Campeche dividers outside the editable registration", () => {
    for (const plate of ["DKZ-894-B", "ab*–1*2–x", "A/B", "CUSTOM12345", ""]) {
      const runs = registrationRuns(renderToString(<LicensePlate state="MX-CAM" plate={plate} />));
      const text = plate.replace(/[–-]/g, "").toUpperCase();
      expect(runs.map(run => run.text).join("")).toBe(text);
      if (text.length === 7) {
        expect(runs.map(run => run.text)).toEqual([text.slice(0, 3), text.slice(3, 6), text.slice(6)]);
        expect(runs[0].right).toBeLessThan(runs[1].left);
        expect(runs[1].right).toBeLessThan(runs[2].left);
      }
    }
  });

  it.each([
    ["salmon", "S", "M"],
    ["cultural-trust", "C", "U"],
  ] as const)("keeps the Oregon %s issue code separate from the serial", (variant, top, bottom) => {
    for (const plate of ["00000", "ABC*1", "CUSTOM12345", ""]) {
      const html = renderToString(<LicensePlate state="OR" variant={variant} plate={plate} />);
      expect(html).toContain(`>${top}</text>`);
      expect(html).toContain(`>${bottom}</text>`);
      const runs = registrationRuns(html);
      expect(runs.map(run => run.text).join("")).toBe(plate);
      expect(runs.every(run => run.left >= 300 && run.right <= 960)).toBe(true);
    }
  });

  it("keeps the Route 66 word and digits apart and clear of the shield", () => {
    for (const plate of ["ROUTE66", "TRAIL12", "AZ*1", "CUSTOM12345"]) {
      const runs = registrationRuns(renderToString(<LicensePlate state="AZ" variant="route-66" plate={plate} />));
      expect(runs.map(run => run.text).join("")).toBe(plate);
      expect(runs[0].left).toBeGreaterThan(265);
      if (plate.length === 7) {
        expect(runs.map(run => run.text)).toEqual([plate.slice(0, 5), plate.slice(5)]);
        expect(runs[0].right).toBeLessThan(runs[1].left);
      }
    }
  });

  it("keeps the Ohio Pride word collage visible with a blank registration", () => {
    const html = renderToString(<LicensePlate state="OH" variant="ohio-pride" plate="" />);
    expect(html).toContain("THE BUCKEYE STATE");
    expect(html).toContain("DISCOVEROHIO.COM");
    expect(registrationRuns(html).map(run => run.text).join("")).toBe("");
  });

  it("keeps Mississippi registrations on either side of the guitar", () => {
    for (const plate of ["HJC187", "ab–****", "CUSTOM12345", "A"]) {
      const runs = registrationRuns(renderToString(<LicensePlate state="MS" variant="guitar" plate={plate} />));
      expect(runs[0]!.right).toBeLessThan(390);
      if (plate.length > 1) {
        expect(runs).toHaveLength(2);
        expect(runs[1]!.left).toBeGreaterThan(610);
      }
    }
  });

  it("keeps curved lettering on each Mississippi plate linked to its own paths", () => {
    const html = renderToString(<>
      <LicensePlate state="MS" variant="guitar" plate="HJC187" />
      <LicensePlate state="MS" variant="guitar" plate="ABC123" />
    </>);
    const ids = new Set<string>();
    const plates = html.match(/<svg\b[\s\S]*?<\/svg>/g)!;
    expect(plates).toHaveLength(2);
    for (const svg of plates) {
      const links = [...svg.matchAll(/<textPath\b[^>]*href="#([^"]+)"/g)];
      expect(links.length).toBeGreaterThan(0);
      const paths = new Set([...svg.matchAll(/<path\b[^>]*\bid="([^"]+)"/g)].map(match => match[1]));
      for (const [, id] of links) {
        expect(paths.has(id)).toBe(true);
        expect(ids.has(id!)).toBe(false);
        ids.add(id!);
      }
    }
  });

  it("uses the Northwest Territories numeric dies only for six-digit registrations", () => {
    for (const plate of ["331-758", "001 234", "ab–**34", "12345", "1234567", ""]) {
      const html = renderToString(<LicensePlate state="CA-NT" plate={plate} />);
      const clean = plate.replace(/[ –-]/g, "").toUpperCase();
      expect(registrationRuns(html).map(run => run.text).join("")).toBe(clean);
      expect(html.includes('data-face="northwest-territories-numeric"')).toBe(/^\d{6}$/.test(clean));
    }
  });

  it.each(["CA", "FL", "MA", "RI", "VT", "AZ", "AK", "CT", "CO", "WI"])("scopes the reflective field and raised ink to each %s instance", state => {
    const [first, second] = state === "WI" ? ["AJA6236", "ABC1234"]
      : state === "CT" ? ["AB12345", "XY54321"]
      : ["ABC234", state === "CA" || state === "FL" ? "1ABC234" : "123ABC"];
    const html = renderToString(<><LicensePlate state={state} plate={first} /><LicensePlate state={state} plate={second} /></>);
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

  it.each([
    ["MA", "215-bg2", 480, 520],
    ["RI", "570 184", 465, 511],
    ["VT", "HBP245", 440, 545],
    ["AZ", "875MCA", 486, 514],
    ["AK", "KAS976", 431, 567],
    ["CO", "DIA J37", 482, 518],
    ["NV", "093-2C6", 494, 538],
    ["CA-NL", "abc–125", 480, 555],
    ["CA-SK", "135 abc", 435, 560],
    ["CA-NS", "frp–490", 385, 615],
    ["CA-NU", "000 524", 428, 565],
    ["MN", "457-MKZ", 459, 548],
  ] as const)("keeps %s groups clear of the center on standard and masked plates", (state, sample, left, right) => {
    for (const plate of [sample, "abc–*99", "ABCDEF", "GHIJKL", "MNOPQR", "STUVWX", "YZ0123", "456789"]) {
      const html = renderToString(<LicensePlate state={state} plate={plate} />);
      const clean = plate.replace(/[ –-]/g, "").toUpperCase();
      const runs = registrationRuns(html);
      expect(runs.map(run => run.text)).toEqual([clean.slice(0, 3), clean.slice(3)]);
      expect(runs[0]!.right).toBeLessThan(left);
      expect(runs[1]!.left).toBeGreaterThan(right);
    }
  });

  it.each([
    ["CT", "aa-67001", "AA", "67001", 301, 339],
    ["CT", "AB **123", "AB", "**123", 301, 339],
    ["MT", "6 68450B", "6", "68450B", 275, 324],
    ["MT", "*–2345A", "*", "2345A", 275, 324],
    ["MT", "mt*99x", "M", "T*99X", 275, 324],
    ["WY", "0P 0000", "0P", "0000", 284, 482],
    ["WY", "1-2345", "1", "2345", 284, 482],
    ["WY", "custom-12345", "CUST", "OM12345", 284, 482],
    ["MI", "dnj–0955", "DNJ", "0955", 400, 507],
    ["MI", "AB* 1**4", "AB*", "1**4", 400, 507],
    ["WI", "aja-6236", "AJA", "6236", 405, 457],
    ["WI", "W** 12*4", "W**", "12*4", 405, 457],
  ] as const)("keeps %s registration %s clear of its offset symbol", (state, plate, prefix, suffix, left, right) => {
    const runs = registrationRuns(renderToString(<LicensePlate state={state} plate={plate} />));
    expect(runs.map(run => run.text)).toEqual([prefix, suffix]);
    expect(runs[0]!.right).toBeLessThan(left);
    expect(runs[1]!.left).toBeGreaterThan(right);
  });

  it.each(["MA", "RI", "VT", "AZ", "AK", "CT", "MT", "CO"])("keeps %s custom inputs on the proportional face", state => {
    for (const plate of ["", "A", "ABC!23", "ABC1234", "CUSTOM12345"]) {
      const html = renderToString(<LicensePlate state={state} plate={plate} />);
      const runs = registrationRuns(html);
      expect(runs.map(run => run.text).join("")).toBe(plate);
      expect(html).not.toContain('-dies"');
      if (state === "AK" && plate.length < 5) expect(runs[0]!.right).toBeLessThan(431);
      if (state === "AZ") expect(runs[0]!.left).toBeGreaterThan(130);
    }
  });

  it.each(["WI", "MN", "ND"])("keeps %s custom registrations within the frame", state => {
    for (const plate of ["", "A", "AB*9", "CUSTOM12345"]) {
      const html = renderToString(<LicensePlate state={state} plate={plate} />);
      const runs = registrationRuns(html);
      expect(runs.map(run => run.text).join("")).toBe(plate);
      if (state === "WI") expect(html).toContain('data-face="barlow-condensed-500"');
      for (const run of runs) {
        expect(run.left).toBeGreaterThanOrEqual(40);
        expect(run.right).toBeLessThanOrEqual(960);
      }
    }
  });

  it("distinguishes North Dakota's slashed zero from the letter O", () => {
    const html = renderToString(<LicensePlate state="ND" plate="0O" />);
    const paths = [...html.split('data-registration="0O"')[1]!.split("</g>")[0]!.matchAll(/<path [^>]*d="([^"]+)"/g)];
    expect(paths).toHaveLength(2);
    expect(paths[0]![1]).not.toBe(paths[1]![1]);
  });

  it("keeps short Wyoming registrations east of the horse", () => {
    for (const plate of ["X", "AB12"]) {
      const runs = registrationRuns(renderToString(<LicensePlate plate={plate} state="WY" />));
      expect(runs).toHaveLength(1);
      expect(runs[0]!.left).toBeGreaterThan(482);
    }
  });

  it("keeps Kansas registrations clear of the Capitol and within the state outline", () => {
    for (const plate of ["038ADQ2", "AAAAAAA", "custom–12345"]) {
      const [run] = registrationRuns(renderToString(<LicensePlate plate={plate} state="KS" />));
      expect(run!.left).toBeGreaterThan(180);
      expect(run!.right).toBeLessThan(940);
    }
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

  it("allows exact heading and motto lengths without changing automatic widths", () => {
    const props = { plate: "ABC123", state: "TN", name: "Tennessee", registrationFace: BEBAS_NEUE_400, colors: ["#fff"], heading: "TENNESSEE", footer: "MOTTO", footerStyle: { size: 20 } };
    const automatic = renderToString(<BaselinePlate {...props} />);
    const spaced = renderToString(<BaselinePlate {...props} headingStyle={{ length: 600 }} footerStyle={{ size: 20, length: 300 }} />);
    expect(automatic).not.toMatch(/textLength="600"[^>]*>TENNESSEE</);
    expect(spaced).toMatch(/textLength="600"[^>]*>TENNESSEE</);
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
