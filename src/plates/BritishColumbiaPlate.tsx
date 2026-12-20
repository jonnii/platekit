"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function BritishColumbiaPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="British Columbia" field="#fcfbf4"
    serial={{ ink: "#133b68", start: 43, end: 957, top: 136, bottom: 355, weight: 23, gap: [428, 571], reserveGap: true }}>
    <g transform="translate(435 213) skewY(-12)">
      <path d="M0 0Q33 -17 63 0T126 0V70Q95 90 63 70T0 70Z" fill="#176eb5" />
      <path d="M0 22Q32 4 64 22T126 22M0 49Q32 31 64 49T126 49" stroke="white" strokeWidth="8" fill="none" />
      <path d="M0 0L126 28M0 29L126 0M60 0V35" stroke="#dd3733" strokeWidth="11" />
      <path d="M17 55L46 58L43 35L62 59L80 39L77 65L102 62L65 80Z" fill="#f6b63c" />
    </g>
    <Legend y={122} width={825} size={78} ink="#196ba6" font="serif" weight={500}>Beautiful British Columbia</Legend>
  </SeriesPlate>;
}
