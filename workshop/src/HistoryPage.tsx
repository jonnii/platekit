import { useEffect, useState } from "react";
import { ARTWORK_KEYS, PLATE_METADATA } from "../../tools/artwork/metadata";
import type { Timeline } from "../server/history";

const keys = [...ARTWORK_KEYS].sort((a,b) => PLATE_METADATA[a].name.localeCompare(PLATE_METADATA[b].name));
const button = "rounded-lg border border-zinc-300 bg-white px-3 py-2 text-sm disabled:cursor-default disabled:opacity-40";
const field = "mt-1 block w-full rounded-lg border border-zinc-300 bg-white p-2.5 text-sm font-normal";

export default function HistoryPage({ state, plate }: { state?: string; plate?: string }) {
  const [key, setKey] = useState(keys.find(k => k === state?.toUpperCase()) ?? "NY");
  const [tags, setTags] = useState(new URLSearchParams(location.search).get("mode") === "tags");
  const [sample, setSample] = useState(plate ?? "");
  const [serial, setSerial] = useState(plate ?? "");
  const [data, setData] = useState<Timeline>();
  const [error, setError] = useState("");
  const [visual, setVisual] = useState(false);
  const [index, setIndex] = useState(0);
  const [speed, setSpeed] = useState(1250);
  const [playing, setPlaying] = useState(false);
  const frames = (data?.frames ?? []).filter(frame => tags || !visual || frame.changed);
  const current = frames[index];
  const seek = (n: number) => { setPlaying(false); setIndex(n); };

  useEffect(() => {
    const controller = new AbortController();
    const params = new URLSearchParams({ state: key });
    if (serial) params.set("plate", serial);
    if (tags) params.set("mode", "tags");
    history.replaceState(null, "", "/history?" + params);
    setData(undefined);
    setError("");
    setPlaying(false);
    setIndex(0);
    fetch("/api/plate-history?" + params, { signal: controller.signal })
      .then(async res => {
        if (!res.ok) throw new Error(await res.text());
        const timeline: Timeline = await res.json();
        if (!controller.signal.aborted) setData(timeline);
      }).catch(err => { if (!controller.signal.aborted) setError(String(err)); });
    return () => controller.abort();
  }, [key, serial, tags]);

  useEffect(() => {
    if (!playing) return;
    const id = window.setTimeout(() => {
      if (index === frames.length - 1) setPlaying(false);
      else setIndex(index + 1);
    }, speed);
    return () => clearTimeout(id);
  }, [playing, index, speed, frames.length]);

  return <main className="mx-auto max-w-6xl p-5 sm:p-9">
    <h1 className="text-3xl font-semibold tracking-tight">Plate history</h1>
    <p className="mt-2 text-sm text-zinc-600">Follow one registration through local Git history. Each frame uses the fonts bundled at that point.</p>
    <form className="my-6 grid gap-3 text-xs font-medium sm:grid-cols-3" onSubmit={event => { event.preventDefault(); setSerial(sample); }}>
      <label>Design<select className={field} value={key} onChange={e => setKey(keys.find(k => k === e.target.value)!)}>
        {keys.map(k => <option key={k} value={k}>{PLATE_METADATA[k].name}</option>)}
      </select></label>
      <label>Timeline<select className={field} value={tags ? "tags" : "commits"} onChange={e => setTags(e.target.value === "tags")}>
        <option value="commits">Commits affecting this design</option><option value="tags">Tagged releases</option>
      </select></label>
      <label>Registration<span className="flex items-end gap-2"><input className={field} maxLength={20} placeholder={PLATE_METADATA[key].sample}
        value={sample} onChange={e => setSample(e.target.value)} /><button className={button} type="submit">Apply</button></span></label>
    </form>
    {error ? <p role="alert">{error}</p> : !data ? <p role="status">Reading local revisions…</p> : !current ?
      <p>No {tags ? "tagged releases" : "commits"} contain this design in this clone.</p> :
      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <section className="min-w-0 rounded-2xl border border-zinc-200 bg-white p-5">
          <div className="relative aspect-[2/1] overflow-hidden">
            {frames.map((frame,i) => <iframe key={frame.commit + frame.subject} title={frame.subject} sandbox="allow-same-origin"
              className="absolute inset-0 h-full w-full border-0" style={{ visibility: i === index ? "visible" : "hidden" }}
              aria-hidden={i !== index} tabIndex={-1} srcDoc={frame.html} />)}
          </div>
          <input className="my-5 block w-full accent-(--blue)" type="range" aria-label="History frame"
            min={0} max={frames.length - 1} value={index} onChange={e => seek(Number(e.target.value))} disabled={frames.length < 2} />
          <div className="flex flex-wrap items-center gap-2">
            <button type="button" className={button} disabled={!index} onClick={() => seek(index - 1)}>Previous</button>
            <button type="button" disabled={frames.length < 2} className="min-w-20 rounded-lg bg-(--blue) px-4 py-2 text-sm text-white disabled:opacity-40"
              onClick={() => { if (!playing && index === frames.length - 1) setIndex(0); setPlaying(!playing); }}>{playing ? "Pause" : index === frames.length - 1 ? "Replay" : "Play"}</button>
            <button type="button" className={button} disabled={index + 1 === frames.length} onClick={() => seek(index + 1)}>Next</button>
            <select aria-label="Playback speed" className={button} value={speed} onChange={e => setSpeed(Number(e.target.value))}>
              <option value="2500">0.5×</option><option value="1250">1×</option><option value="625">2×</option><option value="312">4×</option>
            </select><span className="ml-auto text-sm tabular-nums">{index + 1} / {frames.length}</span>
          </div>
          <p className="mt-5 text-xs text-zinc-500">{current.date} · <a className="underline" href={`https://github.com/jonnii/platekit/commit/${current.commit}`}>{current.commit.slice(0,8)}</a></p>
          <h2 className="mt-1 font-semibold">{current.subject}</h2>
          {!tags && <label className="mt-4 flex items-center gap-2 text-sm"><input type="checkbox" checked={visual}
            onChange={e => { seek(0); setVisual(e.target.checked); }} /> Only changes to rendered markup or fonts</label>}
          <p className="mt-2 text-xs text-zinc-500">{tags ? "Releases before this design existed are omitted." :
            "Includes changes to imported artwork and helpers. Some source edits leave this sample unchanged. Uncommitted edits are excluded."}</p>
        </section>
        <ol className="max-h-[36rem] overflow-auto rounded-2xl border border-zinc-200 bg-white p-2" aria-label="Revision list">
          {frames.map((frame,i) => <li key={frame.commit + frame.subject}>
            <button className="w-full rounded-lg px-3 py-2.5 text-left text-sm hover:bg-zinc-100 aria-[current=true]:bg-(--gold)"
              aria-current={i === index} onClick={() => seek(i)}>
              <span className="block font-mono text-xs text-zinc-500">{frame.date} · {frame.commit.slice(0,7)}</span>
              {frame.subject}</button>
          </li>)}
        </ol>
      </div>}
    {!!data?.skipped.length && <p className="mt-4 text-sm text-amber-900" role="alert">Could not render {data.skipped.join(", ")}. See the workshop server log.</p>}
  </main>;
}
