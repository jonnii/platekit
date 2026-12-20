import { createHash } from "node:crypto";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import sharp from "sharp";
import ts from "typescript";
import { z } from "zod";
import { catalog, categories, targets } from "../../site/src/designCatalog.ts";
import { getPlateVariants, PLATES, PLATE_STATES } from "../../src/registry.ts";
import { PLATE_METADATA } from "./metadata.ts";

const id = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/);
const text = z.string().trim().min(1);
const registration = z.string().regex(/^[A-Z0-9*]+$/);
const rect = z.tuple([z.int().nonnegative(), z.int().nonnegative(), z.int().positive(), z.int().positive()]);
const box = rect.refine(([x,y,w,h]) => x+w <= 1000 && y+h <= 500, "Outside the 1000 × 500 plate");
const url = z.url({ protocol: /^https?$/ });
const rowSchema = z.strictObject({
  state: z.enum(PLATE_STATES), id, name: text, category: z.enum(categories),
  component: z.string().regex(/^[A-Z][A-Za-z0-9]+Plate$/), defaultId: id.optional(),
  sample: registration, serial: registration,
  image: text, source: url, page: url, credit: text, license: url.optional(), notes: text.optional(),
  crop: rect.optional(), pdf: z.strictObject({ file: text, page: z.int().positive(), index: z.int().nonnegative() }).optional(),
  runs: z.array(box).min(1).max(2), legends: z.array(box).min(1), exclusions: z.array(box),
});
type Row = z.infer<typeof rowSchema>;
const quote = (value: unknown) => JSON.stringify(value);
const sha = (bytes: Buffer) => createHash("sha256").update(bytes).digest("hex");
const keyOf = (row: Row) => row.state + "-" + row.id.toUpperCase();

async function prepare(row: Row, dir: string) {
  const input = readFileSync(path.resolve(dir, row.image));
  const { width, height } = await sharp(input).metadata();
  const [x, y, w, h] = row.crop ?? [0, 0, width, height];
  if (x + w > width || y + h > height) throw new Error(keyOf(row) + ": crop outside image");
  if (Math.abs(w/h - 2) > .06) console.warn(keyOf(row) + ": check crop aspect " + (w/h).toFixed(3));
  const stored = w > 1260 ? { w: 1260, h: Math.round(1260 * h / w) } : undefined;
  const crop = { left: x, top: y, width: w, height: h };
  const bytes = await sharp(input).extract(crop).resize(stored?.w, stored?.h, { fit: "fill" })
    .flatten({ background: "#fff" }).jpeg({ quality: 96 }).toBuffer();
  const file = "originals/" + keyOf(row).toLowerCase() + ".jpg";
  const src = "/plate-references/" + file;
  const image = { w: width, h: height };
  const pdf = row.pdf;
  const record = {
    stored, source: pdf ? src : row.source, image, plate: { x, y, w, h }, src,
    sha256: sha(bytes), sourceSha256: sha(pdf ? readFileSync(path.resolve(dir, pdf.file)) : input),
    credit: row.credit, page: row.page, license: row.license,
    preparation: pdf && { source: row.source, page: pdf.page, extractedImage: { ...image, sha256: sha(input), index: pdf.index }, crop },
  };
  return { file: "references/" + file, bytes, record };
}

// Use measured reference bounds to start an editable plate. Keep all source imagery out of src/.
function starter(row: Row) {
  const [left, top, width, height] = row.runs[0];
  const second = row.runs[1];
  const end = second ? second[0] + second[2] : left + width;
  const gap = second ? `, gap: [${left + width}, ${second[0]}], reserveGap: true` : "";
  const [x, y, w, h] = row.legends[0];
  const name = PLATES[row.state].name;
  return `"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function ${row.component}(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction={${quote(name)}} field="#f7f7f7"
    serial={{ ink: "#152a54", start: ${left}, end: ${end}, top: ${top}, bottom: ${top + height}${gap} }}>
    <Legend x={${x + w/2}} y={${y + Math.round(h*.8)}} width={${w}} size={${Math.round(h*.8)}} ink="#152a54">{${quote(name.toUpperCase())}}</Legend>
  </SeriesPlate>;
}
`;
}

// Locate object and array literals by declaration and property, preserving unrelated source formatting.
function literal(source: string, declaration: string, ...keys: string[]) {
  const file = ts.createSourceFile("input.tsx", source, ts.ScriptTarget.Latest, true);
  let node = file.statements.filter(ts.isVariableStatement).flatMap(s => [...s.declarationList.declarations])
    .find(d => d.name.getText() === declaration)?.initializer;
  while (node && (ts.isAsExpression(node) || ts.isSatisfiesExpression(node))) node = node.expression;
  for (const key of keys) {
    if (!node || !ts.isObjectLiteralExpression(node)) throw new Error("Expected object in " + declaration);
    node = node.properties.filter(ts.isPropertyAssignment).find(p =>
      (ts.isStringLiteral(p.name) || ts.isIdentifier(p.name)) && p.name.text === key)?.initializer;
  }
  if (node && !ts.isObjectLiteralExpression(node) && !ts.isArrayLiteralExpression(node)) {
    throw new Error("Expected a literal in " + declaration);
  }
  return node;
}

function extend(source: string, declaration: string, keys: string[], lines: string[], prepend = false) {
  const node = literal(source, declaration, ...keys);
  if (!node) throw new Error("Missing " + [declaration, ...keys].join("."));
  const indent = "  ".repeat(keys.length + 1);
  const start = node.getStart() + 1;
  const end = node.end - 1;
  const old = source.slice(start, end).trim();
  const added = lines.join(",\n" + indent);
  const content = prepend ? [added, old] : [old, added];
  return source.slice(0, start) + "\n" + indent + content.filter(Boolean)
    .map(part => part.endsWith(",") ? part : part + ",").join("\n" + indent) +
    "\n" + indent.slice(2) + source.slice(end);
}

function addMap(source: string, decl: string, state: string, entries: string[]) {
  if (literal(source, decl, state)) return extend(source, decl, [state], entries);
  return extend(source, decl, [], [quote(state) + ": {\n    " + entries.join(",\n    ") + ",\n  }"]);
}

function updateState(files: Record<string,string>, rows: Row[]) {
  const { state } = rows[0];
  const variants = getPlateVariants(state);
  const defaults = new Set(rows.map(r => r.defaultId).filter(Boolean));
  const first = !variants.length;
  if (defaults.size !== Number(first)) throw new Error(state + ": supply one defaultId only for the first variants");
  const defaultId = [...defaults][0];
  const name = catalog.find(c => c.state === state)!.designs[0].name;
  const base = PLATE_METADATA[state].file.replace(/\.tsx$/, "");
  const entries = rows.map(r => `{ id: ${quote(r.id)}, name: ${quote(r.name)}, component: ${r.component} }`);
  const loaders = rows.map(r => `${quote(r.id)}: () => import("./plates/${r.component}.js")`);
  const samples = rows.map(r => quote(r.id) + ": " + quote(r.sample));
  const registry = "src/registry.ts";
  const site = "site/src/designCatalog.ts";
  const lazy = "src/loaders.ts";
  const ids = rows.map(r => "`" + r.id + "`").join(", ");
  if (first) {
    if (rows.some(r => r.id === defaultId)) throw new Error(state + ": duplicate default ID");
    entries.unshift(`{ id: ${quote(defaultId)}, name: ${quote(name)}, component: ${base} }`);
    loaders.unshift(`${quote(defaultId)}: PLATE_LOADERS[${quote(state)}]`);
    samples.unshift(quote(defaultId) + ": " + quote(PLATE_METADATA[state].sample));
    files[registry] = extend(files[registry], "PLATES", [state], ["variants: [\n      " + entries.join(",\n      ") + ",\n    ]"]);
  } else {
    files[registry] = extend(files[registry], "PLATES", [state, "variants"], entries);
  }
  files[lazy] = addMap(files[lazy], "PLATE_VARIANT_LOADERS", state, loaders);
  files[site] = addMap(files[site], "samples", state, samples);
  const doc = files["README.md"].split("\n");
  const start = doc.indexOf("| State | Default ID | Other IDs |") + 2;
  if (start < 2) throw new Error("Missing design table");
  let i = start;
  while (doc[i].startsWith("| ") && doc[i].split(" | ")[0].slice(2) < state) i++;
  if (first) doc.splice(i, 0, "| " + state + " | `" + defaultId + "` | " + ids + " |");
  else {
    if (!doc[i].startsWith("| " + state + " | ")) throw new Error("Missing README row for " + state);
    doc[i] = doc[i].slice(0, -2) + ", " + ids + " |";
  }
  files["README.md"] = doc.join("\n");
}

const tables = {
  "tools/artwork/metadata.ts": "alternatives",
  "tools/artwork/references.ts": "designReferences",
  "tools/artwork/profiles/index.tsx": "designBounds",
  "tools/artwork/optional-features.ts": "designExclusions",
};
const manifest = "references/original-references.json";
const catalogFile = "site/src/designCatalog.ts";
const registry = "src/registry.ts";
const files = [registry, "src/loaders.ts", catalogFile, "README.md", manifest, ...Object.keys(tables)];

export async function planVariants(input: unknown, dir: string) {
  const rows = z.array(rowSchema).min(1).parse(input);
  const before = Object.fromEntries(files.map(file => [file, readFileSync(file, "utf8")]));
  const after = { ...before };
  const additions = new Map<string, string | Buffer>();
  const records = JSON.parse(before[manifest]);
  const imports = [];
  const lines: Record<string, string[]> = { alternatives: [], designReferences: [], designBounds: [], designExclusions: [] };
  const components = new Set(Object.values(PLATE_METADATA).map(r => r.file.toLowerCase()));
  for (const row of rows) {
    const { component, state, id, name, serial, sample, runs, legends, exclusions } = row;
    const key = keyOf(row);
    const file = component + ".tsx";
    if (Object.hasOwn(records, key) || getPlateVariants(state).some(v => v.id === id)) throw new Error("Duplicate design " + key);
    if (components.has(file.toLowerCase())) throw new Error("Duplicate component " + file);
    components.add(file.toLowerCase());
    if (runs[1] && runs[0][0] + runs[0][2] >= runs[1][0]) throw new Error(key + ": specify non-overlapping runs left to right");
    const prepared = await prepare(row, dir);
    records[key] = prepared.record;
    additions.set(prepared.file, prepared.bytes);
    const path = "src/plates/" + file;
    if (!existsSync(path)) additions.set(path, starter(row));
    imports.push(`import ${component} from "./plates/${component}.js";`);
    const prefix = quote(key) + ": ";
    lines.alternatives.push(prefix + `{ state: ${quote(state)}, variant: ${quote(id)}, name: ${quote(PLATES[state].name + " — " + name)}, file: ${quote(file)}, sample: ${quote(sample)} }`);
    lines.designReferences.push(prefix + `{ serial: ${quote(serial)}, notes: ${quote(row.notes ?? row.credit)} }`);
    lines.designBounds.push(prefix + `{ serial: ${quote(runs)}, legends: ${quote(legends)} }`);
    lines.designExclusions.push(prefix + quote(exclusions));
  }
  for (const state of new Set(rows.map(r => r.state))) updateState(after, rows.filter(r => r.state === state));
  const anchor = "\n\n/** Components and names";
  if (!after[registry].includes(anchor)) throw new Error("Missing registry import boundary");
  after[registry] = after[registry].replace(anchor, "\n" + imports.join("\n") + anchor);
  for (const category of categories) {
    const added = [];
    for (const row of rows.filter(r => r.category === category)) {
      const planned = categories.find(c => targets[c].some(([s, id]) => s === row.state && id === row.id));
      if (planned && planned !== category) throw new Error(keyOf(row) + ": planned under " + planned);
      if (!planned) added.push(`[${quote(row.state)}, ${quote(row.id)}, ${quote(row.name)}]`);
    }
    if (added.length) after[catalogFile] = extend(after[catalogFile], "targets", [category], added, true);
  }
  for (const [file, decl] of Object.entries(tables)) after[file] = extend(before[file], decl, [], lines[decl], true);
  after[manifest] = JSON.stringify(records, null, 2) + "\n";
  for (const file of additions.keys()) if (existsSync(file)) throw new Error("Refusing to replace " + file);
  return {
    keys: rows.map(keyOf), paths: [...files, ...additions.keys()],
    preview: (file: string) => additions.get(file) ?? after[file],
    write() {
      for (const file of files) if (readFileSync(file, "utf8") !== before[file]) throw new Error("Changed during planning: " + file);
      for (const [file, value] of additions) writeFileSync(file, value, { flag: "wx" });
      for (const file of files) writeFileSync(file, after[file]);
    },
  };
}
