import { PLATES, PLATE_STATES, type PlateState } from "../../src/index.ts";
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

export default function Progress({ designs }: { designs: number }) {
  return <section id="progress" className="progress" aria-labelledby="progress-heading">
    <div className="inventory">
      <h2 id="progress-heading">Coverage</h2>
      <dl>
        <div><dt>Jurisdictions</dt><dd>{PLATE_STATES.length} / 51</dd></div>
        <div><dt>Plate designs</dt><dd>{designs}</dd></div>
        <div><dt>Official or issued references</dt><dd>{verified.size} / {PLATE_STATES.length}</dd></div>
      </dl>
      <progress aria-label="Standard designs with an official or issued reference" value={verified.size} max={PLATE_STATES.length} />
      <p>{PLATE_STATES.length - verified.size} standard plates use other reference images.</p>
      <a href={showcase}>Release notes · {latest.version}{latest.preview ? " (preview)" : ""}</a>
    </div>
    <div className="atlas">
      <p className="map-label">Select a state to view its plate history</p>
      <div className="tiles">{grid.flat().map((cell,i) => {
        if (cell === "--") return null;
        const code = cell as PlateState;
        const title = PLATES[code].name + (verified.has(cell) ? " · Official or issued reference" : " · Other sample");
        return <a key={code} aria-label={title} title={title} className={verified.has(cell) ? "covered" : ""}
          style={{gridRow: Math.floor(i / 12) + 1, gridColumn: i % 12 + 1}}
          href={showcase + "?state=" + code + "&view=timeline#compare"}>{cell}</a>;
      })}</div>
      <div className="legend"><span>Official or issued</span><span>Other sample</span></div>
    </div>
  </section>;
}
