import DesignPicker from "./components/DesignPicker";
import { ARTWORK_KEYS, artworkProps, PLATE_METADATA } from "../../tools/artwork/metadata";
import { COMPARISON_WIDTHS as WIDTHS } from "../../tools/artwork/config";
import LicensePlate from "../../src/LicensePlate";
import { PLATES, PLATE_STATES } from "../../src/registry";
import ComparisonOverview from "./components/ComparisonOverview";
import ArtworkMatch, { ArtworkMatches } from "./components/ArtworkMatch";
import ArtworkDetails from "./components/ArtworkDetails";
import ReferencePlate from "./components/ReferencePlate";
import { cleanedReferenceSource, displayReference, originalReference } from "../../tools/artwork/reference-assets";
import { PLATE_REFERENCES, type PlateReference } from "../../tools/artwork/references";
import { useState } from "react";

export default function ComparePage({ state, plate, showAll = false }: { state?: string; plate?: string; showAll?: boolean }) {
  const [hideSerial, setHideSerial] = useState(false);
  const [matchSerial, setMatchSerial] = useState(false);
  const [mountingHoles, setMountingHoles] = useState<false | "slots" | "round">(false);
  const [registrationStickerAreas, setRegistrationStickerAreas] = useState(false);
  const [countyName, setCountyName] = useState("");
  const features = { mountingHoles, registrationStickerAreas, countyName };
  const selected = state?.toUpperCase();
  const selectedKey = ARTWORK_KEYS.find(key => key === selected);
  const jurisdiction = selectedKey ? artworkProps(selectedKey).state : selected;
  const overview = !selected && !showAll;
  const shown = selected
    ? PLATE_REFERENCES.filter(ref => ref.state === selected)
    : showAll ? PLATE_REFERENCES : [];

  function chooseDesign(key: string) {
    const url = new URL("/compare", window.location.origin);
    url.searchParams.set("state", key);
    if (plate) url.searchParams.set("plate", plate);
    window.location.assign(url);
  }

  const page = (
    <main className="px-4 py-7 text-zinc-900 sm:px-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="text-3xl font-semibold tracking-tight">Compare plates</h1>
        <nav aria-label="Comparison views" className="flex gap-4 text-sm font-medium">
          <a href="/compare" aria-current={overview ? "page" : undefined} className="underline-offset-4 hover:underline aria-[current=page]:underline">Priorities</a>
          <a href="/compare?view=all" aria-current={!selected && showAll ? "page" : undefined} className="underline-offset-4 hover:underline aria-[current=page]:underline">All comparisons</a>
        </nav>
      </header>
      <div className="mt-5 flex flex-wrap items-center gap-4 rounded-xl border border-zinc-200 bg-white p-4 text-sm">
        <label className="flex items-center gap-2">State
          <select className="rounded border border-zinc-300 bg-white p-2" value={selectedKey ? jurisdiction : ""}
            onChange={event => chooseDesign(event.target.value)}>
            <option value="" disabled>Choose a state</option>
            {[...PLATE_STATES].sort((a, b) => PLATES[a].name.localeCompare(PLATES[b].name)).map(code =>
              <option key={code} value={code}>{PLATES[code].name} ({code})</option>)}
          </select>
        </label>
        {selectedKey && <DesignPicker selected={selectedKey} onChange={chooseDesign} />}
        {selectedKey && shown.length > 0 && <ArtworkMatch state={selectedKey} />}
      </div>

      {overview ? <ComparisonOverview /> : <>
        <fieldset className="mt-4 flex flex-wrap items-center gap-4 text-sm">
          <legend className="mb-2 font-semibold">Optional plate features</legend>
          <label>Mounting holes <select aria-label="Mounting holes" className="rounded border bg-white p-2" value={mountingHoles || "none"} onChange={(event) => setMountingHoles(event.target.value === "none" ? false : event.target.value as "slots" | "round")}><option value="none">None</option><option value="slots">Slots</option><option value="round">Round</option></select></label>
          <label className="flex items-center gap-2"><input type="checkbox" checked={registrationStickerAreas} onChange={(event) => setRegistrationStickerAreas(event.target.checked)} />Registration sticker areas</label>
          {selected === "FL-COUNTY" && <label>County name <input className="rounded border bg-white p-2" value={countyName} onChange={event => setCountyName(event.target.value)} /></label>}
        </fieldset>

        {shown.length === 0 && selectedKey && (
          <section id="plate-detail" className="mt-8">
            <h2 className="font-semibold">{PLATE_METADATA[selectedKey].name}</h2>
            <p className="my-3 text-sm text-zinc-600">No reference yet. This design is unscored.</p>
            <div className="max-w-[460px]"><LicensePlate plate={plate || PLATE_METADATA[selectedKey].sample} {...artworkProps(selectedKey)} {...features} /></div>
          </section>
        )}
        {!selectedKey && selected && <p id="plate-detail" role="alert" className="mt-6">Unknown design “{selected}”. Choose a state above.</p>}

        {shown.map((ref, index) => (
          <section id={index === 0 ? "plate-detail" : undefined} key={ref.state} className="mt-6 scroll-mt-64 rounded-xl border border-zinc-200 bg-white p-4 overflow-x-auto">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-xl font-semibold">{ref.label}</h2>
              {!selected && <ArtworkMatch state={ref.state} />}
            </div>
            <p className="mt-1 text-xs text-zinc-600">
              <a className="underline" href={`/experiments?state=${ref.state}`}>Experiments</a> ·{" "}
              <a href={ref.src} target="_blank" rel="noreferrer" className="underline">Original photo</a>
              {originalReference(ref) && <> · <a href={originalReference(ref)!.src} target="_blank" rel="noreferrer" className="underline">Scoring crop</a></>}
            </p>
            {ref.notes ? (
              <p className="mt-1 max-w-2xl text-xs text-zinc-500">{ref.notes}</p>
            ) : null}

            <ReferenceCredit reference={ref} />
            {showAll && !selected && <a className="text-sm underline" href={`/compare?state=${ref.state}`}>View this design</a>}
            <div className="mt-4 flex flex-wrap gap-4 text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" name="matchSerial" checked={matchSerial}
                  onChange={event => { setMatchSerial(event.target.checked); setHideSerial(false); }} />
                Match reference registration ({ref.serial || "blank"})
              </label>
              {(cleanedReferenceSource(ref) || displayReference(ref, true).masks) && <label className="flex items-center gap-2">
                <input type="checkbox" name="hideSerial" checked={hideSerial}
                  onChange={event => { setHideSerial(event.target.checked); setMatchSerial(false); }} />
                Hide registration where available (may show reconstructed artwork)
              </label>}
            </div>

            {WIDTHS.map((width) => (
              <div key={width} className="mt-5">
                <div className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-zinc-600">
                  {width}px {width === 340 ? "(card grid)" : "(plate page)"}
                </div>
                <div className="flex flex-wrap items-start gap-5">
                  <div>
                    <div className="mb-1 text-[10px] uppercase tracking-wider text-emerald-700">
                      {displayReference(ref, hideSerial).label}
                    </div>
                    <ReferencePlate reference={ref} width={width} hideSerial={hideSerial} />
                  </div>
                  <div>
                    <div className="mb-1 text-[10px] uppercase tracking-wider text-zinc-600">Platekit · {matchSerial ? ref.serial : "no registration"}</div>
                    <div style={{ width }} data-review-width={width} data-preview={width === 460 && !matchSerial ? "blank" : undefined}>
                      <LicensePlate plate={matchSerial ? ref.serial : ""} {...artworkProps(ref.state)} {...features} />
                    </div>
                  </div>
                </div>
              </div>
            ))}
            <ArtworkDetails reference={ref} hideSerial={hideSerial} />
            <h3 className="mt-6 border-t border-zinc-200 pt-5 font-semibold">Registration samples</h3>
            <form className="my-3 flex flex-wrap gap-3" method="get">
              <input type="hidden" name="state" value={ref.state} />
              <label>Custom registration <input className="border bg-white p-2" name="plate" defaultValue={plate ?? ""} maxLength={20} /></label>
              <button className="rounded bg-zinc-900 px-3 text-white">Preview</button>
            </form>
            {WIDTHS.map((width) => (
              <div key={`samples-${width}`} className="mt-4 flex flex-wrap gap-5">
                {[...new Set([...ref.samples, "AB***34", "CUSTOM12345", ...(plate ? [plate] : [])])].map((sample) => (
                  <figure key={sample}>
                    <figcaption className="mb-1 text-xs text-zinc-500">{sample} — {width}px</figcaption>
                    <div style={{ width }} data-preview={width === 460 && sample === plate ? "sample" : undefined}><LicensePlate plate={sample} {...artworkProps(ref.state)} {...features} /></div>
                  </figure>
                ))}
              </div>
            ))}
          </section>
        ))}
      </>}
    </main>
  );
  return shown.length ? <ArtworkMatches state={selected}>{page}</ArtworkMatches> : page;
}

function ReferenceCredit({ reference }: { reference: PlateReference }) {
  const original = originalReference(reference);
  if (!original?.credit) return null;
  return <p className="mt-1 text-xs text-zinc-600">
    Cropped from <a className="underline" href={original.page ?? reference.src}>{original.credit}</a>
    {original.license && <> · <a className="underline" href={original.license}>License</a></>}
    {original.replaces && " · New baseline. The earlier retail comparison used a different image."}
  </p>;
}
