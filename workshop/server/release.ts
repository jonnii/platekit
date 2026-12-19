import { git, resolveCommit, snapshot } from "../../tools/artwork/history.ts";
import path from "node:path";
import type { Plugin } from "vite";

const moduleId = "virtual:plate-release";

/** Git supplies numeric version ordering. Ignore previews and unrelated tags. */
export function stableTag(sortedTags: string) {
  return sortedTags.split(/\r?\n/).find(tag => /^v(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)$/.test(tag));
}

// Keep the full source tree together so imports, artwork helpers and fonts all
// resolve within the same commit. Never switch branches or touch the Git index.
export async function releaseSnapshot(root: string) {
  const tag = stableTag(await git(root, "tag", "--list", "v*", "--sort=-version:refname"));
  if (!tag) return null;
  const commit = await resolveCommit(root, tag);
  return { tag, commit, src: await snapshot(root, commit) };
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
