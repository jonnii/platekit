import RefreshComparisons from "./RefreshComparisons";
import { useState } from "react";
import Diagnostics from "./Diagnostics";
import { PLATE_METADATA, type ArtworkKey } from "../../../tools/artwork/metadata";
import { useComparisons } from "../useComparisons";

const scoredStateName = (state: string) => PLATE_METADATA[state as ArtworkKey]?.name ?? state;

const labels = {
  ready: "Measured", stale: "Outdated — refresh", "not-run": "Not measured",
  error: "Comparison failed", "missing-reference": "Reference needed",
};
const percent = (value: number | null | undefined) => value == null ? "—" : `${value.toFixed(1)}%`;

function Score({ value }: { value?: number | null }) {
  if (value == null) return "—";
  const color = value >= 90 ? "bg-emerald-600" : value >= 75 ? "bg-amber-600" : "bg-rose-600";
  return <span className="block min-w-14">
    {percent(value)}
    <span aria-hidden="true" className="mt-1 block h-1 overflow-hidden rounded-full bg-zinc-100">
      <span className={`block h-full rounded-full ${color}`} style={{ width: value + "%" }} />
    </span>
  </span>;
}

function Coverage({ label, count, total, accent }: { accent: string; label: string; count: number; total: number }) {
  return <label className="grid gap-2 text-sm">
    <span className="flex justify-between gap-2">
      {label}<span className="font-medium tabular-nums">{count} / {total}</span>
    </span>
    <progress value={count} max={total} className={`h-2 w-full overflow-hidden rounded-full ${accent}`} />
  </label>;
}

export default function ComparisonOverview() {
  const { rows, generatedAt, refresh, onRefresh } = useComparisons();
  const measured = rows.filter((row) => row.status === "ready");
  const ranked = measured.filter((row) => row.scores?.agreement.pixelAgreement != null);
  const [filter, setFilter] = useState("all");
  const visible = rows.filter(row => {
    const info = row.status === "ready" ? row.scores?.diagnostics : undefined;
    if (filter === "issued") return info && ["Agency sample", "Agency PDF", "Plate photo", "Issued scan"].includes(info.source);
    if (filter === "retail") return info?.source === "Retail sample";
    if (filter === "live") return info && info.liveText > 0;
    return true;
  });
  const next = visible.find(row => row.status === "ready" && row.scores?.agreement.pixelAgreement != null);
  return (
    <section id="priorities" className="mt-6 rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <h2 className="text-lg font-semibold">Review priorities</h2>
        <RefreshComparisons running={refresh.running} message={refresh.message} onRefresh={onRefresh} />
      </div>
      {rows.length > 0 && <div className="my-5 grid gap-4 sm:grid-cols-3 sm:gap-8">
        <Coverage label="Measured" accent="accent-blue-600" count={measured.length} total={rows.length} />
        <Coverage label="Ranked" accent="accent-violet-600" count={ranked.length} total={rows.length} />
        <Coverage label="Reviewed in Chrome" accent="accent-teal-600" count={measured.filter(row => row.browser).length} total={rows.length} />
      </div>}
      <label className="mt-4 flex flex-wrap items-center gap-3 text-sm">Show
        <select className="rounded border bg-white px-2 py-1" value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="all">All plates</option>
          <option value="issued">Issued plates and agency samples</option>
          <option value="retail">Retail references</option>
          <option value="live">Live lettering</option>
        </select>
        <span className="text-xs text-zinc-500">{visible.length} shown in overall priority order</span>
      </label>
      {next ? (
        <p className="mt-4 rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-950">
          Start by inspecting <a className="font-semibold underline" href={`/compare?state=${next.state}#plate-detail`}>
            {scoredStateName(next.state)}
          </a> at {percent(next.scores?.agreement.pixelAgreement)} pixel agreement. Largest mismatch in {next.scores?.weakestRegion.toLowerCase()}.
          {next.scores?.diagnostics && <span className="block mt-1">Review {next.scores.diagnostics.review.toLowerCase()} first. {next.scores.diagnostics.flags.join(" · ")}</span>}
        </p>
      ) : filter === "all" ? (
        <p className="mt-4 rounded-lg bg-zinc-50 px-3 py-2 text-sm text-zinc-600">
          Refresh comparisons to identify the plates with the largest artwork differences.
        </p>
      ) : null}
      <details className="mt-4">
        <summary className="cursor-pointer text-sm font-medium">How scores work</summary>
        <p className="mt-3 max-w-4xl text-xs leading-relaxed text-zinc-500">
          Pixel agreement balances detailed regions across all unmasked artwork; smooth areas have reduced weight and
          the frame contributes at most 20%. Shape measures matching edges. Color measures area-wide pixel agreement,
          while Background measures color in smooth reference areas, including gradients and solid shapes. Colors are not calibrated.
          These are comparison metrics, not percentages of visual accuracy. References and text masks affect coverage.
          Artwork scores exclude live text, registrations and optional features. Browser checks compare edge placement
          in lettering and registration regions, plus rim color, at both display sizes. These unaligned readings include
          nearby artwork and lighting. They do not affect rank. Run <code>bun run review-plates</code> to refresh them.
        </p>
      </details>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full whitespace-nowrap text-left text-sm">
          <thead className="border-b border-zinc-200 text-xs text-zinc-500">
            <tr>{["Priority", "Plate", "Review first", "Browser checks", "Pixel agreement", "Shape", "Color", "Background", "Features / coverage", "Status"].map((label) => (
              <th key={label} className="px-3 py-2 font-medium" scope="col">{label}</th>
            ))}</tr>
          </thead>
          <tbody className="divide-y divide-zinc-100">
            {visible.map(row => (
              <tr key={row.state} className={row.status === "ready" ? "" : "text-zinc-500"}>
                <td className="px-3 py-3 tabular-nums">{ranked.includes(row) ? ranked.indexOf(row) + 1 : "—"}</td>
                <th scope="row" className="px-3 py-3 font-medium">
                  <a href={`/compare?state=${row.state}#plate-detail`} className="underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-900">
                    {scoredStateName(row.state)} <span className="text-xs text-zinc-400">{row.state}</span>
                  </a>
                </th>
                <td className="px-3 py-3 text-xs">
                  {row.status === "ready" && row.scores?.diagnostics ? <details>
                    <summary className="cursor-pointer font-medium">{row.scores.diagnostics.review} · {row.scores.diagnostics.source}</summary>
                    <div className="mt-2 w-64">
                      <Diagnostics report={row.scores.diagnostics} />
                      <a className="underline" href={`/experiments?state=${row.state}`}>Open experiments</a>
                    </div>
                  </details> : "—"}
                </td>
                <td className="px-3 py-3 text-xs tabular-nums">
                  {row.browser ? <details>
                    <summary className="cursor-pointer">{row.browser.serial}</summary>
                    <table className="mt-2 border-separate border-spacing-2 text-left">
                      <thead><tr>{["Width", "Lettering", "Serial", "Rim"].map(label => <th className="pr-3" key={label}>{label}</th>)}</tr></thead>
                      <tbody>{row.browser.sizes.map(size => <tr key={size.width}>
                        <td>{size.width}px</td><td><Score value={size.lettering} /></td>
                        <td><Score value={size.registration} /></td><td><Score value={size.rim} /></td>
                      </tr>)}</tbody>
                    </table>
                    <p className="mt-1">{row.browser.fonts.join(", ") || "Outlines only"}</p>
                  </details> : "—"}
                </td>
                <td className="px-3 py-3 font-semibold tabular-nums"><Score value={row.scores?.agreement.pixelAgreement} /></td>
                <td className="px-3 py-3 tabular-nums"><Score value={row.scores?.agreement.shapeAgreement} /></td>
                <td className="px-3 py-3 tabular-nums"><Score value={row.scores?.agreement.colorAgreement} /></td>
                <td className="px-3 py-3 tabular-nums"><Score value={row.scores?.agreement.backgroundColorAgreement} /></td>
                <td className="px-3 py-3 text-xs">
                  {row.scores ? <details>
                    <summary className="cursor-pointer">{row.scores.weakestRegion}</summary>
                    <p className="my-2 max-w-sm whitespace-normal">
                      {percent(row.scores.agreement.coveragePct)} of plate unmasked;
                      {" "}{percent(row.scores.agreement.detailSharePct)} of that area has detail.
                      Regions marked “color only” have too few reference edges to rank.
                    </p>
                    <table className="text-xs tabular-nums">
                      <thead><tr>{["Feature", "Pixels", "Shape", "Color"].map((label) => <th key={label} scope="col" className="pr-3 text-left">{label}</th>)}</tr></thead>
                      <tbody>{row.scores.agreement.features.map((feature) => <tr key={feature.label}>
                        <th scope="row" className="pr-3 font-normal">{feature.label}{!feature.ranked && " (color only)"}</th>
                        <td className="pr-3"><Score value={feature.pixelAgreement} /></td>
                        <td className="pr-3"><Score value={feature.shapeAgreement} /></td>
                        <td><Score value={feature.colorAgreement} /></td>
                      </tr>)}</tbody>
                    </table>
                  </details> : "—"}
                </td>
                <td className="px-3 py-3 text-xs">
                  {row.status === "error" ? (
                    <details className="max-w-xs whitespace-normal text-red-700">
                      <summary className="cursor-pointer">{labels[row.status]}</summary>
                      <p className="mt-2 break-words">{row.message}</p>
                    </details>
                  ) : labels[row.status]}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {generatedAt && <p className="mt-3 text-xs text-zinc-400">Last run: <time dateTime={generatedAt}>{new Date(generatedAt).toUTCString()}</time>. Outdated results are excluded from the ranking.</p>}
    </section>
  );
}
