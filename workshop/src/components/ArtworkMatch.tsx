import { createContext, useContext, type ReactNode } from "react";
import type { ComparisonRow } from "../../../tools/artwork/comparison/data";
import { useComparisons } from "../useComparisons";
import PlateSize from "./PlateSize";
import { matchDetails, matchWeights } from "../../../tools/artwork/comparison/match";

export const matchExplanation = `Shape ${matchWeights.shape}%, pixels ${matchWeights.pixels}%, lettering ${matchWeights.lettering}% and registration ${matchWeights.registration}%. Higher is closer to the reference.`;

export const percent = (value: number | null | undefined) => value == null ? "—" : `${value.toFixed(1)}%`;

export function Score({ value }: { value?: number | null }) {
  if (value == null) return "—";
  const color = value >= 90 ? "bg-emerald-600" : value >= 75 ? "bg-amber-600" : "bg-rose-600";
  return <span className="block min-w-14">
    {percent(value)}
    <span aria-hidden="true" className="mt-1 block h-1 overflow-hidden rounded-full bg-zinc-100">
      <span className={`block h-full rounded-full ${color}`} style={{ width: value + "%" }} />
    </span>
  </span>;
}

type Match = NonNullable<ReturnType<typeof matchDetails>>;

export function MatchBreakdown({ match }: { match: Match }) {
  return <div className="text-xs font-normal leading-relaxed tabular-nums text-zinc-600">
    <p>Shape {percent(match.shape)} · Pixels {percent(match.pixels)} · Coverage {percent(match.coverage)}</p>
    <p>Lettering {percent(match.lettering)} · Registration {percent(match.registration)}</p>
  </div>;
}

export function MatchWarnings({ match }: { match: Match }) {
  return <>
    {match.suspect && <span className="block text-xs font-semibold text-amber-800">
      Check high pixel score · {match.flags.join(" · ")}
    </span>}
    {match.partial && <span className="block text-xs font-medium text-zinc-600" title="Missing browser measurements are omitted and the remaining weights are scaled to 100%.">
      {match.lettering == null && match.registration == null ? "Artwork only" : "Partial browser scores"}
    </span>}
  </>;
}

const status = {
  ready: "Insufficient detail",
  stale: "Outdated",
  "not-run": "Not measured",
  error: "Comparison failed",
  "missing-reference": "No reference",
};

type Matches = {
  rows: Map<string, ComparisonRow>;
  refresh: ReturnType<typeof useComparisons>["refresh"];
  onRefresh: () => void;
};
const MatchesContext = createContext<Matches | null>(null);

// One request per view. Only the score displays update when results arrive,
// keeping the SVGs in the all-designs view out of the polling loop.
export function ArtworkMatches({ state, children }: { state?: string; children: ReactNode }) {
  const { rows, refresh, onRefresh } = useComparisons(state);
  const byDesign = new Map(rows.map(row => [row.state, row]));
  return <MatchesContext.Provider value={{ rows: byDesign, refresh, onRefresh }}>{children}</MatchesContext.Provider>;
}

export default function ArtworkMatch({ state }: { state: string }) {
  const { rows, refresh, onRefresh } = useContext(MatchesContext)!;
  const row = rows.get(state);
  const match = matchDetails(row);
  const retry = row ? ["stale", "not-run", "error"].includes(row.status) : refresh.error;
  return <>
    <PlateSize design={state} />
    <div className="flex max-w-full flex-wrap items-center gap-4 sm:ml-auto" aria-live="polite" title={matchExplanation}>
      <div>
        <p className="text-sm font-semibold">Artwork match</p>
        {match && <>
          <MatchBreakdown match={match} />
          <MatchWarnings match={match} />
        </>}
      </div>
      {match ? (
        <strong className="w-24 shrink-0 text-right text-2xl font-semibold leading-7 tabular-nums">
          <Score value={match.score} />
        </strong>
      ) : (
        <div className="min-w-24 text-right text-xs text-zinc-600">
          <p>{row ? status[row.status] : refresh.error ? "Unavailable" : "Loading…"}</p>
          {retry && <button type="button" disabled={refresh.running} onClick={onRefresh} className="font-medium underline">
            {refresh.running ? "Refreshing…" : "Refresh scores"}
          </button>}
        </div>
      )}
    </div>
  </>;
}
