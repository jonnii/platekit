import type { Design, Metrics, Report } from "./model";
import { change, value } from "./stats";

const el = <T extends HTMLElement = HTMLElement>(selector: string) => document.querySelector<T>(selector)!;
const all = <T extends HTMLElement = HTMLElement>(selector: string) => Array.from(document.querySelectorAll<T>(selector));
const report: Report = JSON.parse(el("#data").textContent!);
const { from, version, designs } = report;
const design = el<HTMLSelectElement>("#design");
const play = el<HTMLButtonElement>("#play");
const url = new URL(location.href);
const requested = url.searchParams.get("state")?.toUpperCase();
if (designs.some(d => d.key === requested)) design.value = requested!;
let active: Design;
let mode = url.searchParams.get("view") ?? "pair";
let frames: Report["revisions"];
let frame = 0;
let timer = 0;
const stop = () => { clearInterval(timer); timer = 0; play.textContent = "Play"; };

function showFrame(index: number) {
  frame = index;
  const rev = frames[index];
  const img = el<HTMLImageElement>(".film img");
  img.src = active.images[rev.tag];
  img.alt = active.name + " " + rev.tag;
  el("#revision").textContent = rev.date + "  ·  " + rev.commit.slice(0,7) + (report.preview && rev.tag === version ? "  ·  Preview" : "");
  all("#steps button").forEach((btn,i) => btn.setAttribute("aria-pressed",String(i === index)));
}

function show(view: string) {
  stop();
  active = designs.find(d => d.key === design.value)!;
  const pair = !!active.before && !!active.after;
  mode = pair && ["pair","wipe"].includes(view) ? view : "timeline";
  url.searchParams.set("state", active.key);
  url.searchParams.set("view", mode);
  url.hash = location.hash;
  history.replaceState(null, "", url);
  for (const btn of all<HTMLButtonElement>("[data-mode]")) {
    btn.disabled = !pair && btn.dataset.mode !== "timeline";
    btn.setAttribute("aria-pressed",String(btn.dataset.mode === mode));
    el("#" + btn.dataset.mode).hidden = btn.dataset.mode !== mode;
  }
  el("#plate-name").textContent = active.name;
  el("#registration").textContent = active.sample;
  el("#notice").textContent = "";
  el("#description").textContent = report.notes.highlights[active.key] ?? (!active.before ? "New design. Earlier releases have no matching plate." : "");
  el("#js-delta").textContent = "JS gzip  " + value("gzipBytes", active.before?.gzipBytes) + " → " +
    value("gzipBytes",active.after?.gzipBytes) + "  ·  " + change("gzipBytes", active.before?.gzipBytes, active.after?.gzipBytes);
  if (pair) {
    for (const [i,tag] of [from,version].entries()) {
      for (const image of [all<HTMLImageElement>("#pair img")[i],all<HTMLImageElement>("#wipe img")[1-i]]) {
        image.src = active.images[tag];
        image.alt = active.name + " " + tag;
      }
    }
  }
  frames = report.revisions.filter(r => active.images[r.tag]);
  el("#steps").replaceChildren(...frames.map(({tag},i) => {
    const button = document.createElement("button");
    button.textContent = tag;
    button.onclick = () => { stop(); showFrame(i); };
    return button;
  }));
  showFrame(frames.length - 1);
  play.disabled = frames.length < 2;
}

design.onchange = () => show(mode);
all("[data-mode]").forEach(btn => { btn.onclick = () => show(btn.dataset.mode!); });
const slider = el<HTMLInputElement>("#wipe input");
slider.oninput = () => el("#wipe").style.setProperty("--split",slider.value + "%");
play.onclick = () => {
  if (timer) return stop();
  if (frame === frames.length - 1) showFrame(0);
  play.textContent = "Pause";
  timer = window.setInterval(() => {
    showFrame(frame + 1);
    if (frame === frames.length - 1) stop();
  }, 1400);
};
document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); });
document.addEventListener("click", event => {
  const link = (event.target as Element).closest<HTMLAnchorElement>("a[data-key]");
  if (!link || event.metaKey || event.ctrlKey) return;
  event.preventDefault();
  design.value = link.dataset.key!;
  show("pair");
  history.replaceState(null, "", "#compare");
  el("#compare").scrollIntoView();
  design.focus({ preventScroll:true });
});

el("#save").onclick = async () => {
  stop();
  const tags = mode === "timeline" ? [frames[frame].tag] : [from,version];
  const selected = active;
  const canvas = document.createElement("canvas");
  canvas.width = tags.length * 960;
  canvas.height = 566;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#f6f5ee";
  ctx.fillRect(0,0,canvas.width,canvas.height);
  try {
    for (const [i,tag] of tags.entries()) {
      const img = new Image();
      img.src = selected.images[tag];
      await img.decode();
      ctx.drawImage(img, i * 960 + 20, 22);
      ctx.font = "bold 24px sans-serif";
      ctx.fillStyle = "#20322b";
      ctx.fillText(selected.name + "   /   " + tag + (report.preview && tag === version ? " preview" : ""), i * 960 + 28, 530);
    }
    const link = document.createElement("a");
    link.download = "platekit-" + selected.key + "-" + tags.join("-") + ".png";
    link.href = canvas.toDataURL();
    link.click();
  } catch {
    el("#notice").textContent = "Could not load the comparison. Check your connection and retry.";
  }
};

const search = el<HTMLInputElement>("#search");
const metric = el<HTMLSelectElement>("#metric");
let sort = 0, order = 1;
function populate() {
  const key = metric.value as keyof Metrics;
  const matches = designs.filter(d => (d.name + " " + d.key).toLowerCase().includes(search.value.trim().toLowerCase()));
  const numeric = (d: Design) => sort === 1 ? d.before?.[key] : sort === 2 ? d.after?.[key] :
    d.after && d.before ? d.after[key] - d.before[key] : undefined;
  matches.sort((a,b) => {
    if (!sort) return order * a.name.localeCompare(b.name);
    const x = numeric(a), y = numeric(b);
    return x == null ? Number(y != null) : y == null ? -1 : order * (x - y);
  });
  all("[data-sort]").forEach((btn,i) => {
    btn.parentElement!.setAttribute("aria-sort", i !== sort ? "none" : order > 0 ? "ascending" : "descending");
    btn.querySelector("span")!.textContent = i === sort ? order > 0 ? "↑" : "↓" : "↕";
  });
  el("#metrics tbody").replaceChildren(...matches.map(d => {
    const row = document.createElement("tr");
    const link = document.createElement("a");
    link.href = "?state=" + d.key + "#compare";
    link.dataset.key = d.key;
    const image = document.createElement("img");
    image.loading = "lazy";
    image.alt = "";
    image.src = d.images[version] ?? d.images[from];
    link.append(image, d.name);
    row.insertCell().append(link);
    const a = d.before?.[key], b = d.after?.[key];
    row.insertCell().textContent = value(key, a);
    row.insertCell().textContent = value(key, b);
    row.insertCell().textContent = change(key, a, b);
    return row;
  }));
  el("#result").textContent = matches.length ? matches.length + " designs · Select a name to compare." : "No designs found. Try a state name or code.";
}
all("[data-sort]").forEach((button,i) => {
  button.onclick = () => { order = i === sort ? -order : i ? -1 : 1; sort = i; populate(); };
});
metric.onchange = search.oninput = populate;
show(mode);
populate();
