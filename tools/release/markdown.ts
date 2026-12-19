import { pages, project, type Report } from "../../site/release/model";
import { change, summary, value } from "../../site/release/stats";

export function markdown(r: Report) {
  const base = pages + r.version + "/";
  const { from, version } = r;
  const current = r.revisions.at(-1)!;
  const first = r.designs.find(d => d.key === Object.keys(r.notes.highlights)[0]);
  const photo = (d: Report["designs"][number], tag: string) => d.images[tag]
    ? `<img width="340" alt="${d.name} ${tag}" src="${base}${d.images[tag]}">` : "—";
  const comparison = (d: Report["designs"][number]) =>
    `${from} | ${version}\n---|---\n${photo(d,from)} | ${photo(d,version)}`;
  const intro = [
    "# Platekit " + version + (r.preview ? " preview" : ""),
    r.notes.intro,
    `[Plate comparison](${base}) · [Download measurements](${base}report.json) · [Compare commits](${project}/compare/${from}...${current.commit})`,
    ...(first ? [comparison(first), "## Selected design changes"] : []),
    ...Object.entries(r.notes.highlights).map(([key,body]) => {
      const d = r.designs.find(item => item.key === key)!;
      return `**[${d.name}](${base}?state=${key}#compare)** — ${body}`;
    }),
    "## Package size and performance",
    ["| Measure | " + from + " | " + version + " | Change |", "|---|---:|---:|---:|",
      ...summary(r).map(row => "| " + row.join(" | ") + " |")].join("\n"),
    `npm pack estimates, Bun ${r.bun}, minified browser JS with React external, gzip level 9. The lazy entry excludes deferred artwork. The render measurement uses seven warm server renders per design on ${r.platform}. Timings vary by machine.`,
    ...r.notes.sections.flatMap(section => ["## " + section.title, ...section.items, ...(section.code ? ["```tsx\n" + section.code + "\n```"] : [])]),
    "## Measurements by design",
    "Both versions use the same registration. Component sizes include shared code. Select a design to view its release history.",
  ];
  const pictures = r.designs.map(d => {
    const row = (field: "bytes" | "gzipBytes") => {
      const a = d.before?.[field], b = d.after?.[field];
      return [field === "bytes" ? "JS" : "Gzip", value(field,a), value(field,b),change(field,a,b)].join(" | ");
    };
    return [`### [${d.name}](${base}?state=${d.key}#compare)${!d.before ? " · New" : ""}`,
      "", comparison(d), "",
      `Size | ${from} | ${version} | Change`, "---|---:|---:|---:", row("bytes"), row("gzipBytes")].join("\n");
  });
  const commits = r.commits.map(c => `- [${c.hash.slice(0,7)}](${project}/commit/${c.hash}) ${c.subject.replaceAll("<", "&lt;")}`);
  return [...intro, "<details><summary>All " + pictures.length + " designs with pictures and sizes</summary>", ...pictures,
    "</details>", "<details><summary>All " + commits.length + " commits</summary>", commits.join("\n"), "</details>\n"].join("\n\n");
}
