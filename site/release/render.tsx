import { renderToStaticMarkup } from "react-dom/server";
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
import { Showcase } from "./Showcase";
import { pages, type Report } from "./model";

export async function renderShowcase(report: Report, folder: string) {
  const style = await readFile(new URL("showcase.css", import.meta.url), "utf8");
  const compiled = await Bun.build({
    entrypoints: [fileURLToPath(new URL("controls.ts", import.meta.url))], target: "browser", minify: true,
  });
  if (!compiled.success) throw new Error(compiled.logs.join("\n"));
  const script = await compiled.outputs[0].text();
  const markup = renderToStaticMarkup(<Showcase report={report} />);
  const data = JSON.stringify(report).replaceAll("<", "\\u003c");
  const title = "Platekit " + report.version + (report.preview ? " preview" : "") + " — Release notes";
  await writeFile(join(folder, "index.html"), `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title}</title><meta name="theme-color" content="#102e50">
<meta name="description" content="Platekit release notes, plate comparisons, component sizes and upgrade requirements.">
<link rel="canonical" href="${pages}${report.version}/"><link rel="icon" href="../../favicon.svg">
<link rel="stylesheet" href="../../theme.css">
<style>${style}</style></head><body>${markup}
<script type="application/json" id="data">${data}</script>
<script type="module">${script}</script></body></html>\n`);
}
