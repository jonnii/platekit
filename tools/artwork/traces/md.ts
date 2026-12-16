import type { TraceSource } from "./types.ts";

// MVA's Maryland Proud artwork. Align the script to the issued plate's raised lettering.
// The dark shadow is distinct from the red ink at the top of each stroke.
export default {
  url: "https://upload.wikimedia.org/wikipedia/commons/c/c7/MVA_MDProud_LicensePlate_390px.png",
  sha256: "35d9cd8e1248e947c1f3a7238fd3608c1e9ac2b9c7fce3a5a1484a4b3f87f130",
  plate: { x: 1, y: 2, width: 374, height: 185 },
  upscale: 6,
  replaces: ["md-name"],
  traces: [{
    name: "MD_NAME", doc: "Maryland",
    box: { x0: 320, y0: 8, x1: 685, y1: 126 },
    ink: ([r, g]) => r - g > 52, smooth: 0.7,
  }],
} satisfies TraceSource;
