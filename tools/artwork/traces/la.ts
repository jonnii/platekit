import type { TraceSource } from "./types.ts";

// SuperSonic337's CC0 photo. The red-green difference isolates red ink from the silver embossing.
export default {
  url: "https://upload.wikimedia.org/wikipedia/commons/b/b7/Louisiana_2026_license_plate.jpg",
  sha256: "bcccb96b127682bb3aa8eac8946788de143e01c4aef9f9d1834beff63908c3b8",
  plate: { x: 50, y: 8, width: 3240, height: 1608 },
  replaces: ["la-name"],
  traces: [{
    name: "LA_NAME", doc: "Louisiana with its connecting stroke and terminal swash",
    box: { x0: 280, y0: 33, x1: 766, y1: 135 },
    ink: ([r, g]) => r - g > 40, smooth: 1.1,
  }],
} satisfies TraceSource;
