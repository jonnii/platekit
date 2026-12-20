"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { CA_NAME } from "../internal/traces/ca.js";
import { TracedLettering } from "../internal/Lettering.js";

export default function CaliforniaSesquicentennialPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="California" field={["#7e7064", "#98928e", "#a09fa1", "#a6a7a9", "#9da0a3"]}
    serial={{ ink: "#14234d", start: 64, end: 946, top: 173, bottom: 380, weight: 27 }} wells={[[43,46,126,70],[834,46,126,70]]}>
    <rect x="27" y="27" width="946" height="445" rx="34" fill="none" stroke="#4d403a" strokeOpacity=".24" strokeWidth="7" />
    <TracedLettering transform="translate(-6 2)" text="California" fill="#781b16" paths={[{ d: CA_NAME() }]} />
    <Legend y={457} width={484} size={56} ink="#b21c22" font="condensed">SESQUICENTENNIAL - 150 YEARS</Legend>
  </SeriesPlate>;
}
