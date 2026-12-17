import { luminance, type Rgb, type TraceSource } from "./types.ts";

// SCDMV's 2026 sample. The descender in Revolutionary ends just above
// the red rule. The white LIBERTY letters sit on the folded blue flag.
const black = (c: Rgb) => luminance(c) < 128;
const white = (c: Rgb) => c[0] > 150 && c[2] > 200;

export default {
  url: "https://dmv.sc.gov/sites/scdmv/files/inline-images/RP4%20Plate.png",
  sha256: "962d830222e7d4902a4a24b69758269606e4bb731eb0140c4702c1bafb45b63b",
  plate: { x: 11, y: 12, width: 1040, height: 516 },
  upscale: 3,
  traces: [
    { name: "SC_MOTTO", doc: "Where the Revolutionary War Was Won", box: { x0: 170, y0: 62, x1: 835, y1: 106 }, ink: black, minArea: 2 },
    { name: "SC_NAME", doc: "South Carolina", box: { x0: 234, y0: 388, x1: 768, y1: 467 }, ink: black },
    { name: "SC_LIBER", doc: "LIBER on the flag", box: { x0: 74, y0: 233, x1: 153, y1: 289 }, ink: white, minArea: 1 },
    { name: "SC_TY", doc: "TY above the soldier’s hat", box: { x0: 139, y0: 216, x1: 177, y1: 248 }, ink: white, minArea: 1 },
  ],
} satisfies TraceSource;
