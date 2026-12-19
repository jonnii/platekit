export type Size = { bytes: number; gzipBytes: number };
export type Metrics = Size & {
  svg: number; svgGzip: number; elements: number; paths: number; pathCharacters: number; renderMs: number;
};
export type Side = {
  packed: number; unpacked: number; fonts: number; files: number;
  dispatcher: Size; lazy: Size | null;
};
export type Design = {
  key: string; name: string; sample: string;
  before?: Metrics; after?: Metrics; images: Record<string, string>;
};
export type Revision = { tag: string; commit: string; date: string };
export type Notes = {
  title: string; intro: string; highlights: Record<string, string>;
  sections: { title: string; items: string[]; code?: string }[];
};
export type Report = {
  from: string; version: string; preview: boolean; revisions: Revision[]; designs: Design[];
  before: Side; after: Side;
  commits: { hash: string; subject: string }[];
  notes: Notes; bun: string; platform: string;
};
export const project = "https://github.com/jonnii/platekit";
export const pages = "https://jonnii.github.io/platekit/releases/";
export function delta(previous: number | undefined, current: number | undefined) {
  if (current == null) return "Removed";
  if (previous == null) return "New";
  if (previous === current) return "0%";
  if (!previous) return "—";
  const change = (current - previous) / previous * 100;
  return (change > 0 ? "+" : "−") + Math.abs(change).toFixed(1) + "%";
}
export const kib = (n: number) => (n / 1024).toFixed(1) + " KiB";
