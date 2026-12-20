"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function ArizonaEducationPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Arizona" field={["#151515", "#646464", "#121212"]}
    serial={{ ink: "#fff", start: 122, end: 902, top: 164, bottom: 363, weight: 22 }} wells={[[836,38,122,85]]}>
    {Array.from({ length: 16 }, (_, i) => <path key={i} transform={`translate(500 235) rotate(${i*22.5})`}
      d="M0 0L-128 -642H128Z" fill="#383838" />)}
    <rect x="0" y="221" width="1000" height="279" fill="#242021" rx="0" />
    <Legend y={92} width={468} size={72} ink="#fff" font="sans">ARIZONA</Legend>
    <Legend y={450} width={390} size={40} ink="#fff" font="sans">SUPPORTING ARIZONA EDUCATION</Legend>
  </SeriesPlate>;
}
