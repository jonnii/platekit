"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function OhioPridePlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Ohio" field="#edeef3"
    serial={{ ink: "#132757", start: 77, end: 930, top: 150, bottom: 356, weight: 24, split: [3, 4], gap: [402, 485], separator: <rect x={412} y={249} width={63} height="22" rx="4" fill="#17285b" /> }} wells={[[42,387,125,85],[839,387,119,85]]}>
    <g stroke="#cdd0d9" strokeWidth="21">
      {Array.from({ length: 11 }, (_, i) => <path key={i} strokeDasharray="5 3 8 3 4 4 9 2 3 12" d={`M24 ${77+i*37}h952`} />)}
    </g>
    <path d="M0 0H1000V32Q530 151 0 35Z" fill="#c52840" />
    <Legend y={84} width={235} size={79} ink="#fff">OHIO</Legend>
    <Legend y={129} width={454} size={36} ink="#989cad">BIRTHPLACE OF AVIATION</Legend>
  </SeriesPlate>;
}
