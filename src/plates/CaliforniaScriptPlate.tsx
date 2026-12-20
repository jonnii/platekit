"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate from "../internal/SeriesPlate.js";
import { CA_NAME } from "../internal/traces/ca.js";
import { TracedLettering } from "../internal/Lettering.js";

export default function CaliforniaScriptPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="California" field={["#d5d1ce", "#dfdcdb", "#cdccce", "#cbc9c8", "#bbb9b8"]}
    serial={{ ink: "#14234d", start: 55, end: 953, top: 198, bottom: 418, weight: 24 }} wells={[[43,46,126,70],[834,46,126,70]]}>
    <rect x="31" y="27" width="940" height="445" rx="28" fill="none" stroke="#fff" opacity=".58" strokeWidth="6" />
    <TracedLettering transform="translate(25 -8) scale(.99 .97)" text="California" fill="#d14430" paths={[{ d: CA_NAME() }]} />
  </SeriesPlate>;
}
