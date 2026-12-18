import { readFile } from "node:fs/promises";
import path from "node:path";
import type { PlateState } from "../../src/registry.ts";
import { PLATE_METADATA } from "./metadata.ts";

const scanner = new Bun.Transpiler({ loader: "tsx" });

/** Read the current files on disk, including generated artwork, even in a long-lived workshop. */
export async function plateInputs(state: PlateState, root = process.cwd(), component?: Buffer) {
  const inputs = new Map<string, Buffer>();
  async function visit(file: string) {
    const key = path.relative(root, file);
    if (inputs.has(key)) return;
    const bytes = inputs.size === 0 && component ? component : await readFile(file);
    inputs.set(key, bytes);
    for (const specifier of scanner.scanImports(bytes)) {
      if (specifier.path.startsWith(".")) {
        await visit(Bun.resolveSync(specifier.path, path.dirname(file)));
      }
    }
  }
  await visit(path.resolve(root, "src/plates", PLATE_METADATA[state].file));
  return inputs;
}
