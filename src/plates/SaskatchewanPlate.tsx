"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function SaskatchewanPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Saskatchewan" field="#f8f5eb"
    serial={{ ink: "#0c5e51", start: 42, end: 956, top: 145, bottom: 362, weight: 26, gap: [418, 581], reserveGap: true }} wells={[[831,377,126,89]]}>
    {[452,493,535].map(x=><g key={x} stroke="#b98f39" strokeWidth="6">
      <path d={`M${x} 202v113`} />
      <path d={`M${x} 142v106`} strokeWidth="26" strokeDasharray="12 4" />
    </g>)}
    <Legend y={106} width={566} size={84} ink="#0c5e51" font="serif" weight={500}>Saskatchewan</Legend>
    <Legend y={449} width={545} size={68} ink="#0c5e51" font="script">Land of Living Skies</Legend>
  </SeriesPlate>;
}
