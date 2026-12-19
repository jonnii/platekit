import { PublicHeader } from "../Brand";
import { pages, project, type Design, type Report } from "./model";
import { fields, summary } from "./stats";

function Plate({ design, tag }: { design: Design; tag: string }) {
  return <img src={design.images[tag]} width="920" height="460" alt={design.name + " " + tag} loading="lazy" />;
}

export function Showcase({ report: r }: { report: Report }) {
  const { notes, from, version } = r;
  const newDesigns = r.designs.filter(d => !d.before && d.after);
  const featured = Object.keys(notes.highlights).map(key => r.designs.find(d => d.key === key)!);
  const first = featured[0] ?? r.designs.find(d => d.before && d.after)!;
  const base = r.revisions.find(rev => rev.tag === from)!;
  const target = r.revisions.at(-1)!;
  return <>
    <PublicHeader />
    <main className="page-width">
      <section className="page-heading" aria-labelledby="release-title">
        <div>
          <h1 id="release-title">{notes.title} <span>{version}</span>{r.preview && <small>Preview</small>}</h1>
          <p>{notes.intro}</p>
        </div>
        <div className="downloads">
          <a href="release-notes.md" download>Download notes (.md)</a>
          <a href="report.json" download>Download data (.json)</a>
        </div>
      </section>
      <nav className="release-index" aria-label="Release sections">
        <a href="#compare">Compare</a>
        {(newDesigns.length > 0 || featured.length > 0) && <a href={newDesigns.length ? "#new" : "#highlights"}>Changes</a>}
        <a href="#sizes">Sizes</a>
        <a href="#notes">{notes.sections.length ? "Upgrade" : "Commits"}</a>
      </nav>
      <div className="release-content">
        <section id="compare">
          <div className="heading"><h2>Plate comparison</h2>
            <label>Design<select id="design" defaultValue={first.key}>{r.designs.map(d => <option key={d.key} value={d.key}>{d.name}</option>)}</select></label>
          </div>
          <div className="viewer">
            <div className="bar"><div className="modes" role="group" aria-label="Comparison view">
              <button data-mode="pair" aria-pressed="true">Side by side</button>
              <button data-mode="wipe" aria-pressed="false">Slider</button>
              <button data-mode="timeline" aria-pressed="false">Timeline</button>
            </div><span className="mono" id="registration">{first.sample}</span></div>
            <div className="stage">
              <div id="pair">{[from,version].map(tag => <figure key={tag}><img src={first.images[tag]} width="920" height="460" alt={first.name + " " + tag} /><figcaption>{tag}</figcaption></figure>)}</div>
              <div id="wipe" hidden><div className="wipe-box">
                <img alt="After" /><img className="old" alt="Before" />
                <span className="handle" aria-hidden="true">↔</span>
                <input type="range" min="0" max="100" defaultValue="50" aria-label="Reveal previous design" />
              </div><p className="labels"><span>{from}</span><span>{version}</span></p></div>
              <div id="timeline" hidden>
                <div className="film"><img alt="" /></div>
                <div className="timeline-controls"><button id="play">Play</button><div id="steps" role="group" aria-label="Choose release"></div></div>
                <p id="revision" className="mono" aria-live="polite"></p>
              </div>
            </div>
            <div className="viewer-foot"><div><strong id="plate-name">{first.name}</strong>
              <p id="description">{notes.highlights[first.key]}</p><p className="mono" id="js-delta"></p></div>
              <button id="save">Download PNG</button></div>
            <p id="notice" role="status"></p>
          </div>
          <p className="fine">All versions use the same registration. Version 0.1.0 uses system fonts.</p>
        </section>

        {newDesigns.length > 0 && <section id="new">
          <h2>New designs</h2>
          <div className="new-grid">{newDesigns.map(d => <a className="tile" key={d.key} href={"?state=" + d.key + "#compare"} data-key={d.key}>
            <Plate design={d} tag={version} /><strong>{d.name}</strong></a>)}</div></section>}

        {!!featured.length && <section id="highlights"><h2>Selected design changes</h2>
          <div className="grid">{featured.map(d => <a key={d.key} className="tile" data-key={d.key} href={"?state=" + d.key + "#compare"}>
            <div><Plate design={d} tag={from} /><Plate design={d} tag={version} /></div>
            <strong>{d.name}</strong><p>{notes.highlights[d.key]}</p></a>)}</div>
        </section>}

        <section id="sizes"><h2>Package size and performance</h2>
          <div className="scroll"><table><thead><tr><th>Measure</th><th>{from}</th><th>{version}</th><th>Change</th></tr></thead>
            <tbody>{summary(r).map(([name,a,b,diff]) => <tr key={name}><th>{name}</th><td>{a}</td><td>{b}</td><td>{diff}</td></tr>)}</tbody></table></div>
          <details><summary>Measurement method</summary>
            <p>npm pack estimates compressed and unpacked bytes from each Git snapshot with release versions applied. Binary font totals exclude license files. 1 KiB = 1,024 bytes.</p>
            <p>Bun {r.bun} minifies standalone browser modules with React external. JS uses gzip level 9 and SVG uses the zlib default. The lazy entry excludes deferred artwork. The dispatcher includes all designs.</p>
            <p>Server rendering uses seven warm React renders per sample on {r.platform}. Timings are illustrative and vary by run. Medians compare only designs present in both revisions. SVG counts include definitions and leave use elements unexpanded.</p>
          </details>
          <h2 className="sub">Measurements by design</h2>
          <p className="fine">Each component includes shared code. Adding the component sizes counts that code more than once.</p>
          <div className="filters"><label>Find a design<input type="search" id="search" placeholder="State name or code" /></label>
            <label>Metric<select id="metric">{Object.entries(fields).map(([key,name]) => <option key={key} value={key}>{name}</option>)}</select></label></div>
          <div className="scroll list"><table id="metrics"><thead><tr>
            {["Design", from, version, "Change"].map((title,i) => <th key={title}><button data-sort={i}>{title} <span></span></button></th>)}
          </tr></thead><tbody></tbody></table></div>
          <p className="fine" id="result" role="status"></p>
        </section>
        <section id="notes"><h2>{notes.sections.length ? "Upgrade information" : "Commit history"}</h2>
          {notes.sections.map(s => <article key={s.title}><h3>{s.title}</h3><div>{s.items.map(item => <p key={item}>{item}</p>)}
            {s.code && <pre><code>{s.code}</code></pre>}</div></article>)}
          <details className="commits"><summary>All {r.commits.length} commits</summary>
            {r.commits.map(c => <p key={c.hash}><a href={project + "/commit/" + c.hash}><code>{c.hash.slice(0,7)}</code></a> {c.subject}</p>)}</details>
        </section>
        <footer><a href="../../">Documentation</a><a href={project + "/compare/" + base.commit + "..." + target.commit}>Compare commits</a>
          <a href={pages + version + "/"}>{version}</a></footer>
      </div>
    </main>
  </>;
}
