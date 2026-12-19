import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { mkdtemp, cp, symlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { gzipSync } from "node:zlib";
import type { Metrics, Side, Size } from "../../site/release/model";
import { measureComponentSizes } from "../artwork/component-sizes";
import { historicalPlate, git } from "../artwork/history";
import { medianRenderMs, metrics } from "../artwork/svg-metrics";
import { type ArtworkKey, PLATE_METADATA } from "../artwork/metadata";

const run = promisify(execFile);

// Measure the actual entry chunk with React external. Dynamic artwork chunks
// belong to individual requests, never to the loader's initial transfer.
async function entrySize(entry: string, splitting = false): Promise<Size> {
  const built = await Bun.build({
    entrypoints: [entry], target: "browser", format: "esm", minify: true, metafile: true,
    external: ["react", "react/*"], splitting, define: { "process.env.NODE_ENV": '"production"' },
  });
  if (!built.success) throw new Error(String(built.logs));
  const entrypoint = built.outputs.find(file => file.path.endsWith("/" + path.parse(entry).name + ".js"));
  if (!entrypoint) throw new Error("Missing entry chunk for " + entry);
  const files = new Set([entrypoint.path]);
  for (const file of files) {
    for (const dep of built.metafile!.outputs[file].imports) {
      if (dep.kind !== "dynamic-import" && built.metafile!.outputs[dep.path]) files.add(dep.path);
    }
  }
  const total = { bytes: 0, gzipBytes: 0 };
  for (const file of files) {
    const bytes = Buffer.from(await built.outputs.find(out => out.path === file)!.arrayBuffer());
    total.bytes += bytes.length;
    total.gzipBytes += gzipSync(bytes, { level: 9 }).length;
  }
  if (splitting && built.outputs.length < 2) throw new Error("Expected code-split plate chunks");
  return total;
}

export async function measure(root: string, temp: string, commit: string, tag: string, src: string, keys: ArtworkKey[]) {
  const cwd = await mkdtemp(path.join(temp, "pack-"));
  const pkg = JSON.parse(await git(root, "show", commit + ":package.json"));
  pkg.version = tag.slice(1);
  await writeFile(path.join(cwd, "package.json"), JSON.stringify(pkg, null, 2) + "\n");
  for (const file of ["tsconfig.json", "README.md", "LICENSE"]) {
    const { stdout } = await run("git", ["show", commit + ":" + file], { cwd: root });
    await writeFile(path.join(cwd, file), stdout);
  }
  await symlink(src, path.join(cwd, "src"), "dir");
  await run(path.join(root, "node_modules/.bin/tsc"), ["-p", "tsconfig.json"], { cwd });
  for (const name of ["fonts", "fonts.css"]) {
    const source = path.join(src, name);
    if (await Bun.file(path.join(src, "fonts.css")).exists()) await cp(source, path.join(cwd, "dist", name), { recursive: true });
  }
  const { stdout } = await run("npm", ["pack", "--json", "--dry-run", "--ignore-scripts", "--offline"], {
    cwd, env: { ...process.env, npm_config_cache: path.join(temp, "npm") }, maxBuffer: 4 * 1024 * 1024,
  });
  const [pack] = JSON.parse(stdout) as { size: number; unpackedSize: number; files: { path: string; size: number }[] }[];
  const loaders = path.join(cwd, "dist/loaders.js");
  const side: Side = {
    packed: pack.size, unpacked: pack.unpackedSize, files: pack.files.length,
    fonts: pack.files.reduce((sum, file) => sum + (/\.(?:woff2?|otf|ttf)$/.test(file.path) ? file.size : 0), 0),
    dispatcher: await entrySize(path.join(cwd, "dist/LicensePlate.js")),
    lazy: await Bun.file(loaders).exists() ? await entrySize(loaders, true) : null,
  };
  const { sizes } = await measureComponentSizes(keys, path.dirname(src));
  const designs: Record<string, Metrics> = {};
  for (const key of keys) {
    const component = await historicalPlate(src, key);
    if (!component) throw new Error("Missing " + key);
    const render = () => component(PLATE_METADATA[key].sample);
    const svg = render().match(/<svg\b[\s\S]*?<\/svg>/)?.[0];
    if (!svg) throw new Error("No artwork for " + key);
    const { bytes: svgBytes, gzipBytes, elements, paths, pathCharacters } = metrics(svg);
    designs[key] = { ...sizes[key], svg: svgBytes, svgGzip: gzipBytes, elements, paths, pathCharacters,
      renderMs: Number(medianRenderMs(render).toFixed(4)) };
  }
  return { side, designs };
}
