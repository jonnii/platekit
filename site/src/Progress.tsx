import { useState } from "react";
import { PLATES, PLATE_STATES, type PlateState } from "../../src/index.ts";
import { availableCount, catalog, totalCount } from "./designCatalog.ts";
import covered from "./coverage.json" with { type: "json" };
import latest from "./latest-release.json" with { type: "json" };

export const showcase = "releases/" + latest.version + "/";
const verified = new Set<string>(covered);

// Approximate geography keeps every jurisdiction the same size and keyboard accessible.
export const grid = [
  "AK -- -- -- -- -- -- -- -- -- -- ME",
  "-- -- -- -- -- -- -- -- -- VT NH --",
  "WA ID MT ND MN WI -- MI -- NY MA RI",
  "OR NV WY SD IA IL IN OH PA NJ CT --",
  "CA UT CO NE MO KY WV VA MD DE -- --",
  "-- AZ NM KS AR TN NC SC DC -- -- --",
  "-- -- -- OK LA MS AL GA -- -- -- --",
  "HI -- -- TX -- -- -- -- FL -- -- --",
].map(row => row.split(" "));

export default function Progress({ browse }: { browse: (state?: PlateState, planned?: boolean) => void }) {
  const [references, setReferences] = useState(false);
  const planned = totalCount - availableCount;
  return <section id="progress" className="progress" aria-labelledby="progress-heading">
    <div className="inventory">
      <h2 id="progress-heading">Coverage</h2>
      <dl>
        <div><dt>Jurisdictions</dt><dd>{PLATE_STATES.length} / 51</dd></div>
        <div><dt>Designs available</dt><dd>{availableCount} / {totalCount}</dd></div>
      </dl>
      <progress aria-label="Available designs in the catalog" value={availableCount} max={totalCount} />
      <p>We track current, older and specialty plates seen on the road. Each design counts once, regardless of artwork detail.</p>
      <div className="inventory-links">
        <a href="#states" onClick={() => browse()}>Browse all {totalCount} designs ↓</a>
        <a href="#states" onClick={() => browse(undefined, true)}>{planned} planned ↓</a>
      </div>
    </div>
    <div className="atlas">
      <div className="switch" role="group" aria-label="Coverage map">
        <button aria-pressed={!references} onClick={() => setReferences(false)}>Designs</button>
        <button aria-pressed={references} onClick={() => setReferences(true)}>References</button>
      </div>
      <p className="map-label">{references ? "Select a state for its release history" : "Select a state to see its designs"}</p>
      <div className="tiles">{grid.flat().map((cell, i) => {
        if (cell === "--") return null;
        const code = cell as PlateState;
        const { available, designs } = catalog.find(row => row.state === code)!;
        const complete = references ? verified.has(code) : available === designs.length;
        const detail = references
          ? (complete ? "Official or issued reference" : "Other sample")
          : `${available} of ${designs.length} available · ${designs.length - available} planned`;
        const title = PLATES[code].name + " · " + detail;
        return <a key={code} aria-label={title} title={title} className={complete ? "covered" : ""}
          style={{ gridRow: Math.floor(i / 12) + 1, gridColumn: i % 12 + 1 }}
          href={references ? showcase + "?state=" + code + "&view=timeline#compare" : "#states"}
          onClick={references ? undefined : () => browse(code)}>{cell}</a>;
      })}</div>
      <div className="legend">{references
        ? <><span>Official or issued ({verified.size})</span><span>Other sample ({PLATE_STATES.length - verified.size})</span></>
        : <><span>All tracked designs available</span><span>More planned</span></>}</div>
      {references && <p className="reference-note">Reference types cover default plates only. <a href={showcase}>Release notes · {latest.version}{latest.preview ? " (preview)" : ""}</a></p>}
    </div>
  </section>;
}
