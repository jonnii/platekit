import { memo, useEffect, useState } from "react";
import release from "virtual:plate-release";
import { LicensePlate, PLATES, PLATE_STATES, type PlateState } from "../../src";
import { PLATE_METADATA } from "../../tools/artwork/metadata";
import { PLATE_REFERENCES } from "../../tools/artwork/references";

const states = [...PLATE_STATES].sort((a, b) => PLATES[a].name.localeCompare(PLATES[b].name));
// Prefer issued examples over a seller's placeholder such as ANYTEXT.
const samples = new Map(PLATE_REFERENCES.filter(ref => /\d/.test(ref.serial)).map(ref => [ref.state, ref.serial]));

type Options = { state?: string; plate?: string; blank?: boolean; slider?: boolean };

export default function BeforeAfterPage(initial: Options) {
  const [state, setState] = useState(states.find(code => code === initial.state?.toUpperCase()) ?? "");
  const [plate, setPlate] = useState(initial.plate ?? "");
  const [blank, setBlank] = useState(initial.blank ?? false);
  const [slider, setSlider] = useState(initial.slider ?? false);
  const shown = states.filter(code => !state || state === code);

  useEffect(() => {
    const params = new URLSearchParams();
    if (state) params.set("state", state);
    if (plate) params.set("plate", plate);
    if (blank) params.set("blank", "1");
    if (slider) params.set("view", "slider");
    history.replaceState(null, "", location.pathname + (params.size ? `?${params}` : ""));
  }, [state, plate, blank, slider]);

  if (!release) return <main className="mx-auto max-w-5xl p-8">
    <h1 className="text-3xl font-semibold">Before &amp; after</h1>
    <p className="mt-4" role="alert">No release snapshot available. Fetch the release tags with <code>git fetch --tags</code> and restart the workshop. Check the server log if the problem persists.</p>
  </main>;

  return <main className="mx-auto max-w-[1160px] px-4 py-6 sm:px-8 sm:py-9">
    {/* Keep the historical custom properties local to the released plates. */}
    <style>{release.fonts.replaceAll(":root", ".release-plate")}</style>
    <header className="mb-4">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Before &amp; after</h1>
      <p className="mt-2 text-sm text-zinc-600">Compare the <a className="font-medium text-zinc-900 underline underline-offset-4"
        href={`https://github.com/jonnii/platekit/releases/tag/${release.tag}`}>{release.tag} release</a> with the current working tree using the same registration.</p>
    </header>
    <div className="mb-5 grid grid-cols-2 items-end gap-2 text-sm sm:sticky sm:top-0 sm:z-10 sm:flex sm:flex-wrap sm:gap-3 sm:bg-zinc-100 sm:py-3">
      <label className="grid min-w-0 flex-1 gap-1.5 font-medium sm:min-w-52">State
        <select className="h-10 w-full min-w-0 rounded-lg border border-zinc-300 bg-white px-3 font-normal" value={state}
          onChange={event => setState(event.target.value)}>
          <option value="">All {states.length} plates</option>
          {states.map(code => <option key={code} value={code}>{PLATES[code].name} ({code})</option>)}
        </select>
      </label>
      <label className="grid min-w-0 flex-1 gap-1.5 font-medium sm:min-w-48">Registration
        <input type="search" className="h-10 w-full min-w-0 rounded-lg border border-zinc-300 bg-white px-3 font-normal disabled:bg-zinc-200"
          placeholder="Use state samples" value={plate} maxLength={20} disabled={blank} onChange={event => setPlate(event.target.value)} />
      </label>
      <label className="flex h-10 items-center gap-2 text-xs sm:px-2 sm:text-sm"><input type="checkbox" checked={blank}
        onChange={event => setBlank(event.target.checked)} className="size-4 accent-zinc-900" /> Hide registration</label>
      <div role="group" aria-label="Comparison view" className="flex h-10 rounded-lg border border-zinc-300 bg-white p-1 text-xs sm:text-sm">
        {([["Side by side", false], ["Slider", true]] as const).map(([label, slide]) => <button type="button" aria-pressed={slider === slide}
          className="grow rounded-md px-1 font-medium aria-pressed:bg-zinc-900 aria-pressed:text-white sm:px-3"
          key={label} onClick={() => setSlider(slide)}>{label}</button>)}
      </div>
    </div>
    <div className="grid gap-6">
      {shown.map(code => <PlatePair key={code} code={code} slider={slider}
        plate={blank ? "" : plate.trim() || samples.get(code) || PLATE_METADATA[code].sample} />)}
    </div>
  </main>;
}

const PlatePair = memo(function PlatePair({ code, plate, slider }: { code: PlateState; plate: string; slider: boolean }) {
  const [position, setPosition] = useState(50);
  if (!release) return null;
  const name = PLATES[code].name;
  const before = release.states.includes(code)
    ? <div className="release-plate"><release.LicensePlate state={code} plate={plate} /></div>
    : <p className="grid aspect-[2/1] place-items-center text-zinc-500">Unavailable in {release.tag}</p>;
  const after = <LicensePlate state={code} plate={plate} />;
  const beforeLabel = <span>Before · {release.tag}</span>;
  const afterLabel = <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-emerald-600" />After · Working tree</span>;
  const labelClass = "mb-2 text-xs font-medium text-zinc-600";

  return <article aria-labelledby={code} className="rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm sm:p-6">
    <header className="mb-4 flex items-center justify-between gap-2 border-b border-zinc-100 pb-3">
      <h2 id={code} className="flex items-center gap-2.5 text-lg font-semibold tracking-tight">
        <span className="rounded-md bg-zinc-100 px-2 py-1 font-mono text-xs tracking-normal text-zinc-600">{code}</span>{name}
      </h2>
      <a href={`/compare?state=${code}&plate=${encodeURIComponent(plate)}#plate-detail`} className="text-xs font-medium text-zinc-600 hover:underline">Compare to photo ↗</a>
    </header>
    {slider ? <div className="mx-auto max-w-[770px]">
      <div className={`${labelClass} flex justify-between`}>{beforeLabel}{afterLabel}</div>
      <div className="relative rounded-lg focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-blue-600">
        {after}
        <div className="absolute inset-0 bg-white" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>{before}</div>
        <div className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_3px_#18181b]" style={{ left: `${position}%` }}>
          <span aria-hidden="true" className="absolute left-1/2 top-1/2 grid size-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-white bg-zinc-900 text-lg text-white shadow">↔</span>
        </div>
        <input type="range" aria-label={`${name} release visibility`} aria-valuetext={`${position}% before, ${100 - position}% after`}
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0" min="0" max="100" value={position}
          onChange={event => setPosition(event.target.valueAsNumber)} />
      </div>
    </div> : <div className="grid gap-5 sm:grid-cols-2 sm:gap-7">
      <figure><figcaption className={labelClass}>{beforeLabel}</figcaption>{before}</figure>
      <figure><figcaption className={labelClass}>{afterLabel}</figcaption>{after}</figure>
    </div>}
  </article>;
});
