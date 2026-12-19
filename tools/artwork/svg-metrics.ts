import { gzipSync } from "node:zlib";
import type { ComponentSize } from "./component-sizes";

export const metrics = (svg: string, bundle?: ComponentSize) => ({
  bundle,
  bytes: Buffer.byteLength(svg),
  gzipBytes: gzipSync(svg).length,
  elements: [...svg.matchAll(/<[a-zA-Z][\w:-]*\b/g)].length,
  paths: [...svg.matchAll(/<path\b/g)].length,
  pathCharacters: [...svg.matchAll(/\bd="([^"]*)"/g)].reduce((sum, match) => sum + match[1].length, 0),
});

export function medianRenderMs(render: () => string) {
  return Array.from({ length: 7 }, () => {
    const start = performance.now();
    render();
    return performance.now() - start;
  }).sort((a, b) => a - b)[3];
}
