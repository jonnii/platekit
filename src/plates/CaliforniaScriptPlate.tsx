"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate from "../internal/SeriesPlate.js";
import { CA_NAME } from "../internal/traces/ca.js";
import { TracedLettering } from "../internal/Lettering.js";

export default function CaliforniaScriptPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="California" field="#fafaf7"
    serial={{ ink: "#14234d", start: 78, end: 924, top: 198, bottom: 397, weight: 24 }} wells={[[43,46,126,70],[834,46,126,70]]}>
    <TracedLettering text="California" fill="#b5282a" paths={[{ d: CA_NAME() }]} />
  </SeriesPlate>;
}
