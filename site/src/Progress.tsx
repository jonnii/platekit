import { useState } from "react";
import { PLATES, type PlateState } from "../../src/index.ts";
import { catalog, countries, totalCount, type Country } from "./designCatalog.ts";
import covered from "./coverage.json" with { type: "json" };
import latest from "./latest-release.json" with { type: "json" };

export const showcase = "releases/" + latest.version + "/";
const verified = new Set<string>(covered);

// Approximate geography keeps every jurisdiction the same size and keyboard accessible.
const us = [
  "AK -- -- -- -- -- -- -- -- -- -- ME",
  "-- -- -- -- -- -- -- -- -- VT NH --",
  "WA ID MT ND MN WI -- MI -- NY MA RI",
  "OR NV WY SD IA IL IN OH PA NJ CT --",
  "CA UT CO NE MO KY WV VA MD DE -- --",
  "-- AZ NM KS AR TN NC SC DC -- -- --",
  "-- -- -- OK LA MS AL GA -- -- -- --",
  "HI -- -- TX -- -- -- -- FL -- -- --",
].map(row => row.split(" "));

function internationalGrid(prefix: "CA" | "MX", rows: string[]) {
  return rows.map(row => row.split(" ").map(cell => cell === "--" ? cell : prefix + "-" + cell));
}

export const maps = {
  "United States": us,
  Canada: internationalGrid("CA", [
    "-- -- -- NU -- -- -- -- -- --",
    "YT NT -- -- -- -- -- -- NL --",
    "BC AB SK MB -- QC -- -- -- --",
    "-- -- -- -- ON -- NB PE -- --",
    "-- -- -- -- -- -- -- NS -- --",
  ]),
  Mexico: internationalGrid("MX", [
    "BCN SON CHH -- -- -- -- -- -- --",
    "BCS SIN DUR COA NLE -- -- -- -- --",
    "-- NAY ZAC SLP TAM -- -- -- -- --",
    "-- JAL AGU GUA QUE HID -- -- YUC ROO",
    "-- COL MIC MEX CMX TLA VER TAB CAM --",
    "-- -- -- GRO MOR PUE OAX CHP -- --",
  ]),
};

export default function Progress({ browse }: { browse: (state?: PlateState) => void }) {
  const [country, setCountry] = useState<Country>("United States");
  const [references, setReferences] = useState(false);
  const codes = maps[country].flat().filter(code => code !== "--");
  const count = codes.filter(code => verified.has(code)).length;
  // The published release timeline currently covers the US only.
  const timeline = references && country === "United States";
  return <section id="progress" className="progress" aria-labelledby="progress-heading">
    <div className="inventory">
      <h2 id="progress-heading">Browse by country</h2>
      <div className="switch" role="group" aria-label="Country">
        {countries.map(name => <button key={name} aria-pressed={country === name}
          onClick={() => setCountry(name)}>{name}</button>)}
      </div>
      <a href="#states" onClick={() => browse()}>View all {totalCount} designs ↓</a>
    </div>
    <div className="atlas">
      <div className="switch" role="group" aria-label="Coverage map">
        <button aria-pressed={!references} onClick={() => setReferences(false)}>Designs</button>
        <button aria-pressed={references} onClick={() => setReferences(true)}>References</button>
      </div>
      <p className="map-label">{timeline ? "Select a state for its release history" : "Select a region to see its designs"}</p>
      {countries.map(name => {
        const grid = maps[name];
        const columns = grid[0]!.length;
        return <div key={name} hidden={name !== country}>
          <div className="tiles" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
            {grid.flat().map((cell, i) => {
              if (cell === "--") return null;
              const code = cell as PlateState;
              const designs = catalog.find(row => row.state === code)!.designs.length;
              const complete = !references || verified.has(code);
              const detail = references
                ? (complete ? "Official or issued reference" : "Other sample")
                : designs + (designs === 1 ? " design" : " designs");
              const title = PLATES[code].name + " · " + detail;
              const history = timeline && name === country;
              return <a key={code} aria-label={title} title={title} className={complete ? "covered" : ""}
                style={{ gridRow: Math.floor(i / columns) + 1, gridColumn: i % columns + 1 }}
                href={history ? showcase + "?state=" + code + "&view=timeline#compare" : "#states"}
                onClick={history ? undefined : () => browse(code)}>{code.split("-").at(-1)}</a>;
            })}
          </div>
        </div>;
      })}
      {references && <div className="legend">
        <span>Official or issued ({count})</span><span>Other sample ({codes.length - count})</span>
      </div>}
      {references && <p className="reference-note">Reference types cover default plates only. <a href={showcase}>Release notes · {latest.version}{latest.preview ? " (preview)" : ""}</a></p>}
    </div>
  </section>;
}
