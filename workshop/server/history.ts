import type { Plugin } from "vite";
import path from "node:path";
import { createHash } from "node:crypto";
import { fontsAt, git, historicalPlate, resolveCommit, snapshot, versionPattern } from "../../tools/artwork/history.ts";
import { ARTWORK_KEYS, PLATE_METADATA, type ArtworkKey } from "../../tools/artwork/metadata.ts";
import { plateInputs } from "../../tools/artwork/plate-inputs.ts";

export type Frame = {
  commit: string; date: string; subject: string; changed: boolean; html: string;
};
export type Timeline = { frames: Frame[]; skipped: string[] };

export async function timeline(root: string, key: ArtworkKey, plate: string, tags: boolean): Promise<Timeline> {
  const revisions: { commit: string; subject: string; date: string }[] = [];
  if (tags) {
    const names = (await git(root, "tag", "--list")).split("\n").filter(t => versionPattern.test(t)).sort(Bun.semver.order);
    for (const subject of names) {
      const commit = await resolveCommit(root, subject);
      revisions.push({ commit, subject, date: await git(root, "show", "-s", "--format=%cs", commit) });
    }
  } else {
    const log = await git(root, "log", "--reverse", "--topo-order", "--format=%H%x09%cs%x09%s", "HEAD", "--", "src");
    for (const line of log.split("\n").filter(Boolean)) {
      const [commit, date, ...subject] = line.split("\t");
      revisions.push({ commit, date, subject: subject.join(" ") });
    }
  }
  const frames: Frame[] = [], skipped: string[] = [];
  let priorSource = "", priorOutput = "", priorFonts = "";
  let usesText = false;
  for (const item of revisions) {
    try {
      const src = await snapshot(root, item.commit);
      if (!await Bun.file(path.join(src, "plates", PLATE_METADATA[key].file)).exists()) continue;
      const inputs = await plateInputs(key, path.dirname(src));
      const digest = createHash("sha256");
      for (const [file, data] of inputs) digest.update(file).update(data);
      const source = digest.digest("hex");
      if (!tags && priorSource === source && !usesText) continue;
      const render = await historicalPlate(src, key);
      if (!render) continue;
      const svg = render(plate);
      usesText = svg.includes("<text");
      const css = usesText ? await fontsAt(src) : "";
      const fonts = createHash("sha256").update(css);
      for (const [, file] of css.matchAll(/url\("\.\/(fonts\/[^"]+)"\)/g)) {
        fonts.update(await Bun.file(path.join(src, file)).bytes());
      }
      const fontKey = fonts.digest("hex");
      if (!tags && priorSource === source && priorFonts === fontKey) continue;
      const output = svg + fontKey;
      const styles = css.replaceAll('url("./fonts/', 'url("/@fs/' + src.replaceAll("\\", "/") + '/fonts/');
      const html = `<!doctype html><meta charset="utf-8"><style>body{margin:0}svg{display:block}${styles}</style>${svg}`;
      frames.push({ ...item, changed: priorOutput !== output, html });
      priorSource = source;
      priorFonts = fontKey;
      priorOutput = output;
    } catch (error) {
      console.warn("Skipping historical component", item.commit, key, error);
      skipped.push(item.commit.slice(0, 8));
    }
  }
  return { frames, skipped };
}

export function plateHistory(): Plugin {
  return {
    name: "platekit-history",
    configureServer(server) {
      const pending = new Map<string, Promise<Timeline>>();
      server.middlewares.use("/api/plate-history", async (req, res) => {
        const query = new URL(req.url ?? "/", "http://localhost").searchParams;
        const key = ARTWORK_KEYS.find(item => item === query.get("state"));
        const plate = query.get("plate") ?? (key ? PLATE_METADATA[key].sample : "");
        if (!key || plate.length > 20) { res.writeHead(400).end("Invalid plate or design"); return; }
        const tags = query.get("mode") === "tags";
        const id = JSON.stringify([key, plate, tags]);
        const request = pending.get(id) ?? timeline(process.cwd(), key, plate, tags);
        pending.set(id, request);
        try {
          const result = await request;
          res.writeHead(200, { "Content-Type": "application/json", "Cache-Control": "no-store" }).end(JSON.stringify(result));
        } catch (err) {
          console.error(err);
          res.writeHead(500).end("Could not read the local Git history.");
        } finally {
          pending.delete(id);
        }
      });
    },
  };
}
