import { readFile } from "node:fs/promises";
import path from "node:path";
import { PLATE_METADATA, type ArtworkKey } from "./metadata.ts";

const scanner = new Bun.Transpiler({ loader: "tsx" });

/** One read pass only. Never share this across requests or before/after checks. */
export function inputReader() {
  const files = new Map<string, Promise<Buffer>>();
  const imports = new WeakMap<Buffer, ReturnType<typeof scanner.scanImports>>();
  return {
    read(file: string) {
      const cached = files.get(file);
      if (cached) return cached;
      const bytes = readFile(file);
      files.set(file, bytes);
      return bytes;
    },
    imports(bytes: Buffer) {
      const cached = imports.get(bytes);
      if (cached) return cached;
      const result = scanner.scanImports(bytes);
      imports.set(bytes, result);
      return result;
    },
  };
}

/** Read the current files on disk, including generated artwork, even in a long-lived workshop. */
export async function plateInputs(state: ArtworkKey, root = process.cwd(), component?: Buffer, reader = inputReader()) {
  const inputs = new Map<string, Buffer>();
  async function visit(file: string) {
    const key = path.relative(root, file);
    if (inputs.has(key)) return;
    const bytes = inputs.size === 0 && component ? component : await reader.read(file);
    inputs.set(key, bytes);
    for (const specifier of reader.imports(bytes)) {
      if (specifier.path.startsWith(".")) {
        await visit(Bun.resolveSync(specifier.path, path.dirname(file)));
      }
    }
  }
  await visit(path.resolve(root, "src/plates", PLATE_METADATA[state].file));
  return inputs;
}
