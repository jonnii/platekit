import { mkdtemp, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { createElement } from "react";
import { prepareComparison } from "../comparison/compare";
import { failedGates } from "../comparison/regression";
import { comparisonFingerprint } from "../comparison/store";
import { originalReference } from "../reference-assets";
import { PLATE_REFERENCES } from "../references";
import { referencePath } from "../paths";

const source = "src/plates/GeorgiaPlate.tsx";
const targets = {
  motto: { run: "GA_MOTTO", label: "Peach State", x: [-6, -3, 0], y: [0, 2, 4], width: [-12, -8, -4, 0] },
  name: { run: "GA_NAME", label: "Georgia", x: [-2, 0, 2], y: [0, 2, 4], width: [-4, 0, 4] },
};

/** Generate a small, reviewable set of edits against the current component. */
export function variants(text: string, key: string) {
  if (key !== "motto" && key !== "name") throw new Error("Use --target=motto or --target=name");
  const target = targets[key];
  const tags = text.match(/<(?:Traced)?Lettering\b[^>]*\/>/g)?.filter(tag => new RegExp(`\\b${target.run}\\b`).test(tag));
  if (tags?.length !== 1) throw new Error(`Expected one ${target.run} lettering element`);
  const tag = tags[0];
  if (tag.startsWith("<TracedLettering")) {
    // Traces are in plate units. Scale about the left edge so changing the
    // width of GEORGIA doesn't also move the entire name across the plate.
    const [left, width] = key === "motto" ? [66, 324] : [401, 528];
    const transform = tag.match(/transform="translate\((-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)\)(?: scale\((\d+(?:\.\d+)?) 1\))?"/);
    if (!transform && /\btransform\s*=/.test(tag)) throw new Error(`Unsupported transform on ${target.run}`);
    const [, x = "0", y = "0", scale = "1"] = transform ?? [];
    const choices = [];
    for (const dx of [-1, 0, 1]) for (const dy of [-1, 0, 1]) for (const dw of key === "motto" ? [-2, -1, 0, 1] : [-2, 0, 2]) {
      if (!dx && !dy && !dw) continue;
      const factor = Number(scale) + dw / width;
      const tx = Number(x) + dx - left * dw / width;
      const ty = Number(y) + dy;
      const attr = `transform="translate(${+tx.toFixed(4)} ${ty}) scale(${+factor.toFixed(6)} 1)"`;
      const next = transform ? tag.replace(transform[0], attr) : tag.replace(/ *\/>$/, ` ${attr} />`);
      choices.push({ x: left * Number(scale) + Number(x) + dx, y: ty, textLength: width * factor, text: text.replace(tag, next) });
    }
    return { label: target.label, choices };
  }
  function number(attr: string) {
    const value = tag.match(new RegExp(`\\b${attr}=\\{(\\d+)\\}`));
    if (!value) throw new Error(`Expected a numeric ${attr} on ${target.run}`);
    return Number(value[1]);
  }
  const x = number("x"), y = number("y"), width = number("textLength");
  const choices = [];
  for (const dx of target.x) for (const dy of target.y) for (const dw of target.width) {
    if (!dx && !dy && !dw) continue;
    const next = tag.replace(`x={${x}}`, `x={${x + dx}}`).replace(`y={${y}}`, `y={${y + dy}}`)
      .replace(`textLength={${width}}`, `textLength={${width + dw}}`);
    choices.push({ x: x + dx, y: y + dy, textLength: width + dw, text: text.replace(tag, next) });
  }
  return { label: target.label, choices };
}

type Report = Awaited<ReturnType<Awaited<ReturnType<typeof prepareComparison>>>>;

export async function sweep(dir: string, baseline: Report, target: string) {
  const fingerprint = await comparisonFingerprint("GA");
  const { label, choices } = variants(await readFile(source, "utf8"), target);
  const ref = originalReference(PLATE_REFERENCES.find(item => item.state === "GA")!);
  if (!ref) throw new Error("Missing pinned Georgia original");
  const run = await prepareComparison("GA", referencePath(ref.src), ref.sha256);
  const folder = await mkdtemp(path.join(dir, "_sweep-"));
  function measure(report: Report) {
    const region = report.diagnostics.windows.find(item => item.label === label);
    if (region?.pixelAgreement == null) throw new Error(`No scored pixels in ${label}`);
    return { local: region.pixelAgreement, shape: region.shapeAgreement,
      overall: report.metrics.agreement.pixelAgreement, failures: failedGates(baseline, report) };
  }
  const current = measure(await run());
  const results = [];
  // The temporary modules resolve the exact same shared helpers as the plate.
  const relative = path.relative(folder, path.dirname(source));
  for (const [index, { text, ...params }] of choices.entries()) {
    const file = path.join(folder, `variant-${index}.tsx`);
    await writeFile(file, text.replaceAll('from "../', `from "${relative}/../`));
    const component = (await import(file)).default;
    const render = (plate: string) => createElement(component, { plate, state: "Georgia" });
    const metrics = measure(await run({ render }));
    results.push({ ...params, ...metrics, index, render });
  }
  if (await comparisonFingerprint("GA") !== fingerprint) throw new Error("Inputs changed during sweep. Repeat the search.");
  results.sort((a, b) => Number(!!a.failures.length) - Number(!!b.failures.length)
    || b.local - a.local || (b.shape ?? 0) - (a.shape ?? 0));
  const shortlist = results.filter(row => !row.failures.length && row.local > current.local).slice(0, 3);
  for (const [i, row] of shortlist.entries()) {
    const imageDirectory = path.join(folder, `pick-${i + 1}`);
    await run({ render: row.render, imageDirectory });
    await writeFile(path.join(imageDirectory, "GeorgiaPlate.tsx"), choices[row.index].text);
  }
  await writeFile(path.join(folder, "results.json"), JSON.stringify({ fingerprint, label, current, results }, null, 2));
  console.log(`${label} starts at ${current.local.toFixed(2)}%. Tested ${results.length} variants. ${shortlist.length} passing improvements shortlisted.`);
  console.table(shortlist.map(({ x, y, textLength, local, shape, overall }) => ({ x, y, textLength, local, shape, overall })));
  console.log(`Review previews and proposed sources in ${folder}. Working artwork unchanged.`);
}
