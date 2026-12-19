import { ARTWORK_KEYS, artworkProps, type ArtworkKey } from "../../../tools/artwork/metadata";
import { getPlateVariants, type PlateState } from "../../../src/registry";

export default function DesignPicker({ selected, onChange }: { selected: ArtworkKey; onChange: (key: ArtworkKey) => void }) {
  const { state } = artworkProps(selected);
  const designs = getPlateVariants(state as PlateState);
  if (!designs.length) return null;
  return <label className="flex items-center gap-2 text-sm">
    Design
    <select className="rounded border border-zinc-300 bg-white p-2" value={selected}
      onChange={event => onChange(event.target.value as ArtworkKey)}>
      {designs.map((design, index) => {
        const key = index === 0 ? state : ARTWORK_KEYS.find(key => {
          const item = artworkProps(key);
          return item.state === state && item.variant === design.id;
        });
        return <option key={design.id} value={key}>{design.name}</option>;
      })}
    </select>
  </label>;
}
