import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { ARTWORK_STATES, PLATE_METADATA } from "../../tools/artwork/metadata";
import type { History, Trial } from "../../tools/artwork/experiments/store";
import Diagnostics, { percent } from "./components/Diagnostics";

const control = "rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm";
const modes = ["Side by side", "Wipe", "Overlay", "Heatmap"] as const;
const clamp = (value: number, limit: number) => Math.min(limit, Math.max(-limit, value));
const delta = (a: number | null, b?: number | null) =>
  a == null || b == null ? "—" : `${a > b ? "+" : ""}${(a - b).toFixed(2)} pp`;

export default function Experiments({ state, session }: { state: string; session: string | null }) {
  const [data, setData] = useState<History>();
  const [error, setError] = useState(false);
  const base = `/experiments?state=${encodeURIComponent(state)}`;
  useEffect(() => {
    const params = new URLSearchParams({ state });
    if (session) params.set("session", session);
    fetch("/api/experiments?" + params).then(response => response.json()).then(setData).catch(() => setError(true));
  }, [state, session]);
  return <main className="mx-auto max-w-[1560px] space-y-5 p-5 text-sm text-zinc-900 sm:p-8">
    <div className="flex flex-wrap items-center gap-3">
      <h1 className="mr-3 text-2xl font-semibold tracking-tight">Plate experiments</h1>
      <select className={control} aria-label="State" value={state} onChange={event => location.assign("/experiments?state=" + event.target.value)}>
        {ARTWORK_STATES.map(code => <option key={code} value={code}>{PLATE_METADATA[code].name}</option>)}
      </select>
      {data?.session && <select aria-label="Session" className={control} value={data.session}
        onChange={event => location.assign(base + "&session=" + event.target.value)}>
        {data.sessions.map(id => <option key={id} value={id}>{new Date(Number(id)).toLocaleString()}</option>)}
      </select>}
      <a className="underline underline-offset-4" href={`/compare?state=${encodeURIComponent(state)}#plate-detail`}>Live comparison</a>
      <button className={control + " ml-auto"} onClick={() => location.reload()}>Reload trials</button>
    </div>
    {error ? <p role="alert">Unable to load this experiment. <a className="underline" href={base}>Open latest session</a></p>
      : !data ? <p>Loading snapshots…</p> : data.trials.length ? <Workbench state={state} data={data} />
      : <section className="space-y-3 rounded-xl border border-zinc-200 bg-white p-6">
        <h2 className="text-lg font-semibold">Capture your first baseline</h2>
        <p>Keep this workshop running and run the command from the repository root. Reload trials when the capture finishes.</p>
        <code className="block overflow-x-auto rounded-lg bg-zinc-900 p-4 text-white">bun run experiment start {state} --url={location.origin}</code>
      </section>}
  </main>;
}

function Workbench({ state, data }: { state: string; data: History }) {
  const [name, select] = useState(data.trials.at(-1)!.name);
  const [mode, setMode] = useState<typeof modes[number]>("Side by side");
  const [against, setAgainst] = useState("original");
  const [mix, setMix] = useState(50);
  const [mask, setMask] = useState(false);
  const [registration, setRegistration] = useState(false);
  const [width, setWidth] = useState(data.trials.length > 1 ? 340 : 460);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const drag = useRef<{ x: number; y: number } | null>(null);
  const baseline = data.trials[0];
  const current = data.trials.find(item => item.name === name)!;
  const report = current.scores.diagnostics;
  const heat = mode === "Heatmap";
  const pair = mode === "Wipe" || mode === "Overlay";
  const browser = current.browser && baseline.browser && !heat && !mask;
  const preview = !browser ? "aligned" : registration ? "sample" : "blank";
  const asset = (trial: Trial, key: string) =>
    `/api/experiments?state=${state}&session=${data.session}&name=${trial.name}&asset=${key}`;
  const limit = (zoom - 1) * 50;
  function move(e: PointerEvent<HTMLDivElement>) {
    if (!drag.current) return;
    const { width, height } = e.currentTarget.getBoundingClientRect();
    setPan({ x: clamp(100 * (e.clientX - drag.current.x) / width, limit),
      y: clamp(100 * (e.clientY - drag.current.y) / height, limit) });
  }
  function image(trial: Trial, key: string) {
    return <img className="absolute inset-0 h-full w-full" draggable={false} alt={trial.name + " " + key}
      src={asset(trial, key)} style={{ transform: `translate(${pan.x}%, ${pan.y}%) scale(${zoom})` }} />;
  }
  function panel(title: string, content: ReactNode) {
    return <figure className="shrink-0" style={{ width }}>
      <figcaption className="mb-2 text-xs font-semibold tracking-wide text-zinc-600">{title}</figcaption>
      <div className={`relative aspect-[2] touch-none select-none overflow-hidden bg-white ${zoom > 1 ? "cursor-grab active:cursor-grabbing" : ""}`}
        onPointerDown={event => {
          const box = event.currentTarget.getBoundingClientRect();
          event.currentTarget.setPointerCapture(event.pointerId);
          drag.current = { x: event.clientX - pan.x * box.width / 100, y: event.clientY - pan.y * box.height / 100 };
        }} onPointerMove={move} onLostPointerCapture={() => { drag.current = null; }}>
        {content}
        {mask && <div className="absolute inset-0 opacity-65">{image(current, "mask")}</div>}
      </div>
    </figure>;
  }
  const left = against === "original" ? image(baseline, "original") : image(baseline, preview);
  const right = image(current, preview);
  const label = against === "original" ? "Original scoring crop" : "Baseline";
  return <>
    <section className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm">
      <div className="flex flex-wrap items-center gap-3 border-b border-zinc-200 p-4">
        <div className="flex flex-wrap rounded-lg bg-zinc-100 p-1">{modes.map(item =>
          <button key={item} aria-pressed={mode === item} onClick={() => setMode(item)}
            className="rounded-md px-3 py-2 text-xs font-medium aria-pressed:bg-zinc-900 aria-pressed:text-white">{item}</button>)}</div>
        {pair && <>
          <select className={control} aria-label="Compare against" value={against} onChange={e => setAgainst(e.target.value)}>
            <option value="original">Original</option><option value="baseline">Baseline</option>
          </select>
          <label>{mode === "Wipe" ? "Split" : "Opacity"} <input className="align-middle" type="range" value={mix} onChange={e => setMix(+e.target.value)} /> {mix}%</label>
        </>}
        <label className="ml-auto">Trial{" "}<select className={control} value={name} onChange={e => select(e.target.value)}>
          {data.trials.map(item => <option key={item.name}>{item.name}</option>)}
        </select></label>
      </div>
      <div className="overflow-x-auto bg-zinc-100 p-5">
        <div className="mx-auto flex w-fit gap-4">
          {heat ? panel(`${name} · red marks uncalibrated mismatches against the original`,
            <>{image(baseline, "original")}{image(current, "diff")}</>)
            : pair ? panel(`${label} / ${name}`, <>
              {left}<div className="absolute inset-0" style={mode === "Wipe" ? { clipPath: `inset(0 0 0 ${mix}%)` } : { opacity: mix / 100 }}>{right}</div>
              {mode === "Wipe" && <div className="absolute inset-y-0 w-0.5 bg-cyan-500" style={{ left: mix + "%" }} />}
            </>) : <>
              {panel("Original scoring crop", image(baseline, "original"))}
              {panel("Baseline", image(baseline, preview))}
              {current !== baseline && panel(name, right)}
            </>}
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-4 border-t border-zinc-200 p-4 text-xs">
        <select aria-label="Width" className={control} value={width} onChange={e => setWidth(+e.target.value)}>
          {[340, 460, 1000].map(n => <option key={n} value={n}>{n} px</option>)}
        </select>
        <label>Zoom <input type="range" min="1" max="6" step="0.25" className="align-middle" value={zoom}
          onChange={e => { setZoom(+e.target.value); setPan({ x: 0, y: 0 }); }} /> {zoom}×</label>
        <button className="underline" onClick={() => { setZoom(1); setPan({ x: 0, y: 0 }); }}>Reset view</button>
        <label><input type="checkbox" checked={mask} onChange={e => setMask(e.target.checked)} /> Scoring mask</label>
        <label className={browser ? "" : "text-zinc-400"}><input type="checkbox" disabled={!browser} checked={browser && registration}
          onChange={e => setRegistration(e.target.checked)} /> Registration · {current.plate}</label>
        {current.browser && <a className="ml-auto underline" href={asset(current, "capture")} target="_blank" rel="noreferrer">Full browser capture ↗</a>}
      </div>
      <p className="px-4 pb-4 text-xs text-zinc-500">
        {mask ? "Dark areas excluded · cyan detail · gray smooth. " : ""}
        {browser ? "Saved browser previews. " : "Scoring view uses aligned artwork without live text or registration. "}
        Zoom and drag any panel to pan all panels.
      </p>
    </section>
    <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_390px]">
      <section className="min-w-0 rounded-xl border border-zinc-200 bg-white p-5">
        <h2 className="mb-3 font-semibold">Trial history</h2>
        <div className="overflow-x-auto">
          <table className="w-full whitespace-nowrap text-left text-xs tabular-nums">
            <thead><tr>{["Trial", "Pixels", "Change", "Shape", "Color", "Bundle gzip", "Elements", "SSR", "Checks"].map(h =>
              <th key={h} className="py-2 pr-4 font-medium text-zinc-500">{h}</th>)}</tr></thead>
            <tbody>{data.trials.map(item => {
              const a = item.scores.agreement;
              return <tr key={item.name} className={item === current ? "bg-teal-50" : "border-t border-zinc-100"}>
                <th className="py-3 pr-4"><button onClick={() => select(item.name)} className="underline">{item.name}</button>{data.accepted === item.name && " ✓"}</th>
                <td>{percent(a.pixelAgreement)}</td><td>{delta(a.pixelAgreement, baseline.scores.agreement.pixelAgreement)}</td>
                <td>{percent(a.shapeAgreement)}</td><td>{percent(a.colorAgreement)}</td>
                <td>{item.cost.bundle.gzipBytes.toLocaleString()} B</td><td>{item.cost.elements}</td><td>{item.cost.renderMs.toFixed(2)} ms</td>
                <td className={item.failures.length ? "text-red-700" : ""}>{item.failures.length ? `${item.failures.length} failed` : item === baseline ? "—" : "Pass"}{!item.browser && " · no browser"}</td>
              </tr>;
            })}</tbody>
          </table>
        </div>
        {current.failures.length > 0 && <p className="my-3 text-red-700">Failed checks · {current.failures.join(" · ")}</p>}
        <p className="mt-4 text-xs text-zinc-500">Changes in percentage points from the baseline. SSR is the median of seven warm server renders.</p>
        <code className="mt-4 block overflow-auto whitespace-nowrap rounded-md bg-zinc-100 p-3 text-xs">bun run experiment try {state} --name=next-trial --session={data.session} --url={location.origin}</code>
      </section>
      {report && <section className="rounded-xl border border-zinc-200 bg-white p-5">
        <h2 className="mb-2 font-semibold">Review {report.review.toLowerCase()} first</h2>
        <Diagnostics report={report} />
        {!!report.windows.length && <>
          <h3 className="mb-2 mt-4 text-xs font-semibold">Diagnostic regions · excluded from ranking weights</h3>
          <table className="w-full text-left text-xs tabular-nums">
            <thead><tr>{["Area", "Pixels", "Change", "Shape", "Color"].map(h => <th key={h} className="font-medium text-zinc-500">{h}</th>)}</tr></thead>
            <tbody>{report.windows.map(w => <tr key={w.label}>
              <th className="py-1 font-normal">{w.label}</th><td>{percent(w.pixelAgreement)}</td>
              <td>{delta(w.pixelAgreement, baseline.scores.diagnostics?.windows.find(b => b.label === w.label)?.pixelAgreement)}</td>
              <td>{percent(w.shapeAgreement)}</td><td>{percent(w.colorAgreement)}</td>
            </tr>)}</tbody>
          </table>
        </>}
      </section>}
    </div>
  </>;
}
