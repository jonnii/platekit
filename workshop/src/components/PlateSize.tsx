import componentSizes from "virtual:plate-component-sizes";
import type { ArtworkKey } from "../../../tools/artwork/metadata";

const formatSize = (bytes: number) => `${(bytes / 1000).toFixed(1)} kB`;

export default function PlateSize({ design, className = "" }: { design: string; className?: string }) {
  const size = componentSizes[design as ArtworkKey];
  if (!size) return null;
  return <dl className={`flex flex-wrap gap-x-4 gap-y-1 text-xs font-normal tabular-nums ${className}`}
    title="Minified JavaScript including shared helpers, excluding React and fonts">
    <div className="flex gap-1"><dt className="text-zinc-500">JS</dt><dd className="font-medium text-zinc-700">{formatSize(size.bytes)}</dd></div>
    <div className="flex gap-1"><dt className="text-zinc-500">gzip</dt><dd className="font-medium text-zinc-700">{formatSize(size.gzipBytes)}</dd></div>
  </dl>;
}
