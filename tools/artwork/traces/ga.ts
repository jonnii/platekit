import type { TraceSource } from "./types.ts";

// The DOR AA sample confirms the joined script, white centers and flared serifs.
// https://mvd.dor.ga.gov/motor/plates/images/2004/AA_Large.jpg
// Trace the matching contours from the larger source of the preserved crop.
// Keep full letters and reject isolated sky and blossom fragments. The black
// border is painted behind the script in GeorgiaPlate, leaving its counters open.
export default {
  url: "https://signsandtagsonline.com/cdn/shop/files/custom-text-georgia-peach-state-novelty-license-plate.jpg?v=1700498500&width=1946",
  sha256: "5f3c2b8e2171ec6e3e1ca5f42c6a41eb0de1c0417d234b0eae2b8063a4d25230",
  plate: { x: 96, y: 348, width: 1008, height: 504 },
  upscale: 3,
  replaces: ["ga-motto", "ga-name"],
  traces: [
    { name: "GA_MOTTO", doc: "Peach State, white script", box: { x0: 60, y0: 51, x1: 395, y1: 133 },
      ink: ([r, g, b]) => r > 115 || g > 115 || b > 115, minComponentArea: 320, smooth: 0.65, tolerance: 0.48 },
    { name: "GA_NAME", doc: "GEORGIA", box: { x0: 397, y0: 54, x1: 935, y1: 131 },
      ink: ([r, g, b]) => r < 86 && g < 95 && b < 95, minComponentArea: 500, smooth: 0.68, tolerance: 0.48 },
  ],
} satisfies TraceSource;
