import RefreshComparisons from "./RefreshComparisons";
import { useState } from "react";
import Diagnostics from "./Diagnostics";
import PlateSize from "./PlateSize";
import { MatchBreakdown, MatchWarnings, matchExplanation, percent, Score } from "./ArtworkMatch";
import { matchDetails } from "../../../tools/artwork/comparison/match";
import { PLATE_METADATA, type ArtworkKey } from "../../../tools/artwork/metadata";
import { useComparisons } from "../useComparisons";

const scoredStateName = (state: string) => PLATE_METADATA[state as ArtworkKey]?.name ?? state;

const labels = {
  ready: "Measured", stale: "Outdated — refresh", "not-run": "Not measured",
  error: "Comparison failed", "missing-reference": "Reference needed",
};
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
  const matches = rows.map(row => ({ row, match: matchDetails(row) }));
  const ranked = matches.filter(item => item.match);
  const ranks = new Map(ranked.map(({ row }, index) => [row.state, index + 1]));
  const [filter, setFilter] = useState("all");
  const visible = matches.filter(({ row, match }) => {
    if (filter === "suspect") return match?.suspect;
    if (filter === "partial") return match?.partial;
    const info = row.status === "ready" ? row.scores?.diagnostics : undefined;
    if (filter === "issued") return info && ["Agency sample", "Agency PDF", "Plate photo", "Issued scan"].includes(info.source);
    if (filter === "retail") return info?.source === "Retail sample";
    if (filter === "live") return info && info.liveText > 0;
    return true;
  });
  const first = visible.find(item => item.match);
  const next = first?.row;
  return (
    <section id="priorities" className="mt-6 rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <h2 className="text-lg font-semibold">Review priorities</h2>
        <RefreshComparisons running={refresh.running} message={refresh.message} onRefresh={onRefresh} />
      </div>
      {rows.length > 0 && <div className="my-5 grid gap-4 sm:grid-cols-3 sm:gap-8">
        <Coverage label="Measured" accent="accent-blue-600" count={measured.length} total={rows.length} />
        <Coverage label="Ranked" accent="accent-violet-600" count={ranks.size} total={rows.length} />
        <Coverage label="Reviewed in Chrome" accent="accent-teal-600" count={measured.filter(row => row.browser).length} total={rows.length} />
      </div>}
      <label className="mt-4 flex flex-wrap items-center gap-3 text-sm">Show
        <select className="rounded border bg-white px-2 py-1" value={filter} onChange={e => setFilter(e.target.value)}>
          <option value="all">All plates</option>
          <option value="suspect">Check high pixel scores ({ranked.filter(item => item.match?.suspect).length})</option>
          <option value="partial">Incomplete browser scores ({ranked.filter(item => item.match?.partial).length})</option>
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
          </a> at {percent(first?.match?.score)} artwork match. Lowest pixel agreement in {next.scores?.weakestRegion.toLowerCase()}.
          {first?.match && <MatchWarnings match={first.match} />}
          {next.scores?.diagnostics && <span className="block mt-1">Review {next.scores.diagnostics.review.toLowerCase()} first. {next.scores.diagnostics.flags.join(" · ")}</span>}
        </p>
      ) : filter === "all" ? (
        <p className="mt-4 rounded-lg bg-zinc-50 px-3 py-2 text-sm text-zinc-600">
          Refresh comparisons to identify the plates with the largest artwork differences.
        </p>
      ) : null}
      <details className="mt-4">
        <summary className="cursor-pointer text-sm font-medium">How artwork match works</summary>
        <p className="mt-3 max-w-4xl text-xs leading-relaxed text-zinc-500">
          {matchExplanation} Shape measures edge alignment. Pixel agreement gives detail more weight than flat areas.
          Each includes up to 20% frame weight. Lettering and registration use the average shape match at 340 and 460 px
          with the reference serial. A missing measurement drops out and the other weights scale to 100%.
          Plates with too little detail outside the frame stay unranked. Check scores with at least 80% pixel agreement
          when shape is below 40% or less than 30% of the plate is measured. Lighting and reference quality can affect all scores.
          Run <code>bun run review-plates:resume</code> to refresh missing browser checks, then reload.
        </p>
      </details>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full whitespace-nowrap text-left text-sm">
          <thead className="border-b border-zinc-200 text-xs text-zinc-500">
            <tr>{["Priority", "Plate", "Artwork match", "Review first", "Browser checks", "Weakest pixel region", "Status"].map((label) => (
              <th key={label} className="px-3 py-2 font-medium" scope="col">{label}</th>
            ))}</tr>
          </thead>
          <tbody className="divide-y divide-zinc-100">
            {visible.map(({ row, match }) => (
              <tr key={row.state} className={row.status === "ready" ? "" : "text-zinc-500"}>
                <td className="px-3 py-3 tabular-nums">{ranks.get(row.state) ?? "—"}</td>
                <th scope="row" className="min-w-44 max-w-sm whitespace-normal px-3 py-3 font-medium">
                  <a href={`/compare?state=${row.state}#plate-detail`} className="underline decoration-zinc-300 underline-offset-4 hover:decoration-zinc-900">
                    {scoredStateName(row.state)} <span className="text-xs text-zinc-400">{row.state}</span>
                  </a>
                  <PlateSize design={row.state} className="mt-1" />
                </th>
                <td className="px-3 py-3 font-semibold tabular-nums" title={matchExplanation}>
                  {match ? <>
                    <details>
                      <summary className="cursor-pointer"><span className="inline-block align-middle"><Score value={match.score} /></span></summary>
                      <MatchBreakdown match={match} />
                    </details>
                    <div className="mt-1 max-w-52 whitespace-normal"><MatchWarnings match={match} /></div>
                  </> : "—"}
                </td>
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
                <td className="px-3 py-3 text-xs">
                  {row.status === "ready" && row.scores ? <details>
                    <summary className="cursor-pointer">{row.scores.weakestRegion}</summary>
                    <p className="mt-2 tabular-nums">
                      Shape {percent(row.scores.agreement.shapeAgreement)} · Color {percent(row.scores.agreement.colorAgreement)} · Background {percent(row.scores.agreement.backgroundColorAgreement)}
                    </p>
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
                  ) : row.status === "ready" && !match ? "Insufficient detail" : labels[row.status]}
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
