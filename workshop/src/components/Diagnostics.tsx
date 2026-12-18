import type { Diagnostics as Report } from "../../../tools/artwork/comparison/diagnostics";

export function percent(value: number | null | undefined) {
  return value == null ? "—" : `${value.toFixed(2)}%`;
}

export default function Diagnostics({ report }: { report: Report }) {
  return <div className="space-y-1 whitespace-normal text-xs leading-relaxed text-zinc-600">
    <p>{report.source} · Aligned by ({report.dx}, {report.dy}) px · Anchor MAE {report.mae.toFixed(1)} ·
      {" "}{percent(report.unaligned)} before alignment</p>
    <p>{report.scoredText} outlined text regions scored · {report.liveText} live text elements excluded</p>
    {report.flags.length > 0 && <p className="font-medium text-amber-800">{report.flags.join(" · ")}</p>}
  </div>;
}
