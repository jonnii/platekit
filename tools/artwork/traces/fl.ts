import type { Rgb, TraceSource } from "./types.ts";

// Wikimedia Commons photograph of a 2023 plate (CC BY-SA 4.0). The plate
// fills the crop. Include the pale green hairlines of the Y and final M,
// using the green/red separation to reject the neutral screw shadows.
// A tighter red threshold and wider blur isolate the embossed motto
// where the halftone peninsula shows through the S and T.
const printed = (c: Rgb) => c[0] < 129 && c[2] < 150 && c[1] - c[0] > 26;
const embossed = (c: Rgb) => c[2] < 145 && c[0] < 104 && c[1] - c[0] > 20;

export default {
  url: "https://upload.wikimedia.org/wikipedia/commons/4/48/Fl_Plate_2023.jpg",
  sha256: "429305faadfe72dea5b845284b2e142ac44ed73c9c35dd163704e350b687aee2",
  plate: { x: 0, y: 0, width: 3050, height: 1512 }, // the scoring reference crop of this same image: exact registration
  traces: [
    { name: "FL_URL", doc: "MYFLORIDA.COM along its arc", box: { x0: 197.1, y0: 16.1, x1: 825.9, y1: 140.9 }, ink: printed, minComponentArea: 60, smooth: .7, tolerance: .38 },
    { name: "FL_MOTTO", doc: "SUNSHINE STATE, embossed", box: { x0: 218.2, y0: 414.7, x1: 815.3, y1: 503 }, ink: embossed, minComponentArea: 85, smooth: 1.45, tolerance: .4 },
  ],
} satisfies TraceSource;
