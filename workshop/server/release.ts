import { execFile } from "node:child_process";
import { mkdir, mkdtemp, rename, stat } from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";
import type { Plugin } from "vite";

const git = promisify(execFile);
const moduleId = "virtual:plate-release";

/** Git supplies numeric version ordering. Ignore previews and unrelated tags. */
export function stableTag(sortedTags: string) {
  return sortedTags.split(/\r?\n/).find(tag => /^v(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)$/.test(tag));
}

// Keep the full source tree together so imports, artwork helpers and fonts all
// resolve within the same commit. Never switch branches or touch the Git index.
export async function releaseSnapshot(root: string) {
  const { stdout } = await git("git", ["tag", "--list", "v*", "--sort=-version:refname"], { cwd: root });
  const tag = stableTag(stdout);
  if (!tag) return null;
  const commit = (await git("git", ["rev-parse", `refs/tags/${tag}^{commit}`], { cwd: root })).stdout.trim();
  const cache = path.join(root, ".platekit-dev", "releases");
  const dest = path.join(cache, commit);
  if (!(await stat(dest).catch(() => null))) {
    const { stdout: tar } = await git("git", ["archive", "--format=tar", commit, "src"], {
      cwd: root, encoding: "buffer", maxBuffer: 32 * 1024 * 1024,
    });
    await mkdir(cache, { recursive: true });
    const temp = await mkdtemp(path.join(cache, "extract-"));
    await new Bun.Archive(tar).extract(temp);
    await rename(temp, dest);
  }
  return { tag, commit, src: path.join(dest, "src") };
}

export function plateRelease(): Plugin {
  return {
    name: "platekit-release",
    resolveId(id) {
      if (id === moduleId) return `\0${moduleId}`;
    },
    async load(id) {
      if (id !== `\0${moduleId}`) return;
      try {
        const release = await releaseSnapshot(process.cwd());
        if (release) {
          const { tag, commit, src } = release;
          return `
            import { LicensePlate, PLATE_STATES } from ${JSON.stringify(path.join(src, "index.ts"))};
            import fonts from ${JSON.stringify(path.join(src, "fonts.css") + "?inline")};
            export default { tag: "${tag}", commit: "${commit}", LicensePlate, states: PLATE_STATES, fonts };
          `;
        }
      } catch (error) {
        this.warn(`Could not read the previous Platekit release. ${String(error)}`);
      }
      return "export default null;";
    },
  };
}
