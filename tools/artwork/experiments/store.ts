import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { ARTWORK_STATES } from "../metadata.ts";
import type { scoresFromReport } from "../comparison/data.ts";
import type { ComponentSize } from "../component-sizes.ts";

export type Trial = {
  name: string;
  captured: string;
  fingerprint: string;
  browser: boolean;
  plate: string;
  failures: string[];
  scores: ReturnType<typeof scoresFromReport>;
  cost: {
    bytes: number; gzipBytes: number; paths: number; elements: number;
    pathCharacters: number; bundle: ComponentSize; renderMs: number;
  };
};

export function validName(name: string) {
  return /^[a-z0-9][a-z0-9-]{0,47}$/.test(name);
}

export function sessionPath(state: string, session: string) {
  if (!ARTWORK_STATES.some(code => code === state) || !/^\d{13}$/.test(session)) throw new Error("Invalid experiment");
  return path.resolve(".platekit-dev/experiments", state, session);
}

export function assetPath(state: string, session: string, name: string, asset: string) {
  if (!validName(name)) throw new Error("Invalid trial name");
  const slug = state.toLowerCase() + "-plate";
  const files = new Map([
    ["original", slug + "-reference-resized.png"], ["mask", slug + "-scoring-mask.png"],
    ["diff", slug + "-heatmap.png"], ["aligned", slug + "-rendered-aligned.png"],
    ["raw", slug + "-rendered.png"], ["capture", `browser/${state}.png`],
    ["blank", `browser/${state}-blank.png`], ["sample", `browser/${state}-sample.png`],
  ]);
  const file = files.get(asset);
  if (!file) throw new Error("Unknown asset");
  return path.join(sessionPath(state, session), name, file);
}

async function optional<T>(read: Promise<T>, fallback: T) {
  try { return await read; }
  catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
    return fallback;
  }
}

export async function history(state: string, requested?: string) {
  const root = path.dirname(sessionPath(state, "0000000000000"));
  const dirs = await optional(readdir(root), []);
  const sessions = [];
  for (const dir of dirs.filter(id => /^\d{13}$/.test(id)).sort().reverse()) {
    if (await optional(readFile(path.join(root, dir, "baseline/trial.json")), null)) sessions.push(dir);
  }
  const session = requested ?? sessions[0];
  const trials: Trial[] = [];
  if (!session) return { sessions, session, trials, accepted: null };
  if (!sessions.includes(session)) throw new Error("Unknown experiment");
  const dir = sessionPath(state, session);
  for (const name of (await readdir(dir)).filter(validName)) {
    const json = await optional(readFile(path.join(dir, name, "trial.json"), "utf8"), null);
    if (json) trials.push(JSON.parse(json));
  }
  trials.sort((a, b) => a.captured.localeCompare(b.captured));
  const accepted = await optional(readFile(path.join(dir, "accepted.txt"), "utf8"), null);
  return { sessions, session, trials, accepted };
}

export type History = Awaited<ReturnType<typeof history>>;
