import { useState } from "react";
import { getPlateVariants, LicensePlate, type PlateState } from "../../src";
import { ARTWORK_KEYS, artworkProps, PLATE_METADATA } from "../../tools/artwork/metadata";
import PlateSize from "./components/PlateSize";

const designs = [...ARTWORK_KEYS].sort((a, b) =>
  artworkProps(a).state.localeCompare(artworkProps(b).state)
);

export default function Gallery({ initialPlate = "" }: { initialPlate?: string }) {
  const [plate, setPlate] = useState(initialPlate);
  return <main className="px-6 py-10">
    <h1 className="text-4xl font-semibold tracking-tight">Plate gallery</h1>
    <p className="mt-2 text-zinc-600">50 states and Washington, DC. Preview a registration across every plate.</p>
    <div className="my-7 flex flex-wrap items-end gap-3">
      <label className="grid gap-2 text-sm">Registration
        <input name="plate" value={plate} onChange={(event) => setPlate(event.target.value)}
          placeholder="Use each state's sample" maxLength={20} className="rounded-lg border border-zinc-300 bg-white px-3 py-2 text-base" />
      </label>
      <button type="button" onClick={() => setPlate("")} className="rounded-lg bg-zinc-900 px-4 py-2 text-white">Reset samples</button>
    </div>
    <p className="mb-4 text-xs text-zinc-500">Sizes are per-component minified JavaScript bundles, including shared helpers. React and font files are excluded.</p>
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-6">
      {designs.map((design) => {
        const props = artworkProps(design);
        const metadata = PLATE_METADATA[design];
        const defaultName = !props.variant && getPlateVariants(props.state as PlateState)[0]?.name;
        return <article key={design} className="rounded-xl border border-zinc-200 bg-white p-5">
          <h2 className="mb-4 flex justify-between gap-2 text-sm font-semibold">
            <span>{metadata.name}{defaultName && ` — ${defaultName}`}</span>
            <span className="font-normal text-zinc-500">{props.state}</span>
          </h2>
          <LicensePlate plate={plate.trim() || metadata.sample} {...props} />
          <PlateSize design={design} className="mt-4 border-t border-zinc-100 pt-3" />
        </article>;
      })}
    </div>
  </main>;
}
