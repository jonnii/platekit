import { execFile } from "node:child_process";
import { mkdir, mkdtemp, readFile, rename, rm, stat } from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";
import { createElement, type ComponentType } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { PLATE_METADATA, type ArtworkKey } from "./metadata.ts";

const run = promisify(execFile);
export const versionPattern = /^v(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)(?:-[\w.-]+)?$/;
export async function git(root: string, ...args: string[]) {
  return (await run("git", args, { cwd: root, maxBuffer: 8 * 1024 * 1024 })).stdout.trimEnd();
}

export async function resolveCommit(root: string, ref: string) {
  if (ref !== "HEAD" && !versionPattern.test(ref) && !/^[a-f0-9]{7,40}$/.test(ref)) throw new Error("Use HEAD, a version tag or a commit hash.");
  const revision = versionPattern.test(ref) ? "refs/tags/" + ref : ref;
  return git(root, "rev-parse", "--verify", revision + "^{commit}");
}

// Only immutable, reachable source snapshots are used for rendering. No checkout or install.
const extracts = new Map<string, Promise<string>>();
export function snapshot(root: string, commit: string) {
  if (!/^[a-f0-9]{40}$/.test(commit)) throw new Error("Expected a resolved commit");
  const cache = path.join(root, ".platekit-dev", "releases");
  const dest = path.join(cache, commit);
  const existing = extracts.get(dest);
  if (existing) return existing;
  const pending = (async () => {
    const src = path.join(dest, "src");
    if (await stat(src).catch(() => null)) return src;
    const { stdout: tar } = await run("git", ["archive", "--format=tar", commit, "src"], {
      cwd: root, encoding: "buffer", maxBuffer: 64 * 1024 * 1024,
    });
    await mkdir(cache, { recursive: true });
    const temp = await mkdtemp(path.join(cache, "extract-"));
    try {
      await new Bun.Archive(tar).extract(temp);
      await rename(temp, dest).catch(async err => {
        if (!(await stat(src).catch(() => null))) throw err;
      });
    } finally {
      await rm(temp, { recursive: true, force: true });
    }
    return src;
  })();
  extracts.set(dest, pending);
  return pending.finally(() => extracts.delete(dest));
}

export async function fontsAt(src: string) {
  const file = path.join(src, "fonts.css");
  return await Bun.file(file).exists() ? readFile(file, "utf8") : "";
}

type Plate = ComponentType<{ state: string; plate: string }>;
export async function historicalPlate(src: string, key: ArtworkKey) {
  const entry = PLATE_METADATA[key];
  const file = path.join(src, "plates", entry.file);
  if (!await Bun.file(file).exists()) return null;
  const { default: component } = await import(/* @vite-ignore */ file) as { default: Plate };
  const state = "state" in entry ? PLATE_METADATA[entry.state].name : entry.name;
  return (plate: string) => renderToStaticMarkup(createElement(component, { state, plate }), { identifierPrefix: key + "-" });
}
