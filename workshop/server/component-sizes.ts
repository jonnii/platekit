import type { Plugin } from "vite";
import { fileURLToPath } from "node:url";
import { measureComponentSizes, type ComponentSize } from "../../tools/artwork/component-sizes.ts";
import { ARTWORK_KEYS, type ArtworkKey } from "../../tools/artwork/metadata.ts";

const moduleId = "virtual:plate-component-sizes";
const resolvedId = `\0${moduleId}`;
const metadata = fileURLToPath(new URL("../../tools/artwork/metadata.ts", import.meta.url));

/** Cache only workshop builds. Audits always measure from disk. */
export function gallerySizes() {
  const entries = new Map<ArtworkKey, { size: ComponentSize; inputs: string[] }>();
  let revision = 0;
  return {
    invalidate(file: string) {
      revision++;
      for (const [key, entry] of entries) {
        if (file === metadata || entry.inputs.includes(file)) entries.delete(key);
      }
    },
    async get(key: ArtworkKey) {
      const cached = entries.get(key);
      if (cached) return cached;
      const started = revision;
      const { sizes, inputs } = await measureComponentSizes([key]);
      const entry = { size: sizes[key], inputs };
      if (revision === started) entries.set(key, entry);
      return entry;
    },
  };
}

export function componentSizes(): Plugin {
  const cache = gallerySizes();
  return {
    name: "platekit-component-sizes",
    resolveId(id) {
      if (id === moduleId) return resolvedId;
    },
    watchChange(file) {
      cache.invalidate(file);
    },
    async load(id) {
      if (id !== resolvedId) return;
      const entries = await Promise.all(ARTWORK_KEYS.map(key => cache.get(key)));
      for (const input of new Set(entries.flatMap(entry => entry.inputs))) this.addWatchFile(input);
      this.addWatchFile(metadata);
      const sizes = Object.fromEntries(ARTWORK_KEYS.map((key, index) => [key, entries[index].size]));
      return `export default ${JSON.stringify(sizes)};`;
    },
  };
}
