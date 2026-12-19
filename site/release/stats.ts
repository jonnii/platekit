import { delta, kib, type Metrics, type Report } from "./model";

export const fields = {
  gzipBytes: "JS gzip", bytes: "Minified JS", svg: "SVG bytes", svgGzip: "SVG gzip",
  elements: "SVG elements", paths: "Paths", pathCharacters: "Path characters", renderMs: "Server render",
} satisfies Record<keyof Metrics, string>;

export function value(field: keyof Metrics, n?: number) {
  if (n == null) return "—";
  if (field === "renderMs") return n.toFixed(3) + " ms";
  return n.toLocaleString("en-US") + (["svg","svgGzip","bytes","gzipBytes"].includes(field) ? " B" : "");
}

export function change(field: keyof Metrics, a?: number, b?: number) {
  if (a == null || b == null) return delta(a,b);
  const gap = b - a;
  return (gap > 0 ? "+" : gap < 0 ? "−" : "") + value(field, Math.abs(gap)) + " (" + delta(a,b) + ")";
}

export function summary(r: Report) {
  const shared = r.designs.filter(d => d.before && d.after);
  const median = (key: keyof Metrics, side: "before" | "after") => {
    const data = shared.map(d => d[side]![key]).sort((a,b) => a-b);
    return (data[Math.floor((data.length - 1)/2)] + data[Math.floor(data.length/2)]) / 2;
  };
  const rows: [string, number | undefined, number | undefined, (n: number) => string][] = [
    ["Package download", r.before.packed, r.after.packed, kib],
    ["Installed files", r.before.unpacked, r.after.unpacked, kib],
    ["Font binaries", r.before.fonts, r.after.fonts, kib],
    ["All designs · JS gzip", r.before.dispatcher.gzipBytes, r.after.dispatcher.gzipBytes, kib],
    ["Lazy entry · JS gzip", r.before.lazy?.gzipBytes, r.after.lazy?.gzipBytes, n => n.toLocaleString("en-US") + " B"],
  ];
  for (const key of ["gzipBytes","elements","renderMs"] as const) {
    rows.push(["Median " + fields[key], median(key, "before"), median(key, "after"), n => value(key,n)]);
  }
  return rows.map(([name,a,b,format]) => [name, a == null ? "—" : format(a), b == null ? "—" : format(b), delta(a,b)]);
}
