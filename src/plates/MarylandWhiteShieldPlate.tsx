"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function MarylandWhiteShieldPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Maryland" field={["#dbdad7", "#dededb", "#d1d2cc", "#cccdc6", "#c4c1ba"]}
    serial={{ ink: "#19191e", start: 45, end: 960, top: 143, bottom: 370, weight: 26, reserveGap: true, gap: [453,563] }}>
    <g transform="translate(6 -1)">
      <path d="M450 182H552V257Q552 277 529 282L501 293L477 283Q450 278 450 257Z" fill="#ae3531" stroke="#322527" strokeWidth="4" />
      <path d="M450 182H500V238H450ZM500 238H552V252L500 294Z" fill="#e5b83d" />
      {[[526,210],[476,260]].map(([x,y]) =>
        <g key={x} transform={`translate(${x} ${y})`} fill="#faf5eb">
          <path d="M-23 -3H-3V-24H3V-3H23V3H3V23H-3V3H-23Z" />
          <circle cy="-16" r="6" /><circle cx="16" r="6" /><circle cy="16" r="6" /><circle cx="-16" r="6" />
        </g>)}
      <path stroke="#292529" strokeWidth="12" d="M458 185V207L470 219V235M479 184V208L492 220V235M508 240V258L520 270V283M529 240V257L541 269" />
    </g>
    <Legend y={106} width={359} size={94} ink="#19191e" font="script">Maryland</Legend>
    <Legend y={450} width={497} size={66} ink="#19191e" font="script">www.maryland.gov</Legend>
  </SeriesPlate>;
}
