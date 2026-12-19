import type { TraceSource } from "./types.ts";

// Public-domain Empire Gold scan by BuickCenturyDriver on Wikimedia Commons.
// The red channel separates the gold ink from the blue at both ends of the plate.
export default {
  url: "https://upload.wikimedia.org/wikipedia/commons/a/af/New_York_Empire_Gold_License_Plate.jpg",
  sha256: "92808a9c7754069f7e0c1dcd7b824625017316aefbb80a28edbd4aa6c1c97eaf",
  plate: { x: 0, y: 0, width: 810, height: 411 },
  upscale: 3,
  traces: [
    { name: "GOLD_NAME", doc: "Curved NEW YORK", box: { x0: 238, y0: 24, x1: 765, y1: 106 },
      ink: ([r]) => r > 95, minComponentArea: 50, smooth: 0.48, previewFill: "#e89b22" },
    { name: "GOLD_MOTTO", doc: "EMPIRE STATE", box: { x0: 240, y0: 395, x1: 765, y1: 465 },
      ink: ([r]) => r < 151, minComponentArea: 50, smooth: 0.48, previewFill: "#122443" },
  ],
} satisfies TraceSource;
