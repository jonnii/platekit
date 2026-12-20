"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function MarylandWhiteShieldPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Maryland" field="#f5f3ee"
    serial={{ ink: "#19191e", start: 65, end: 946, top: 151, bottom: 354, weight: 22, reserveGap: true, gap: [432,568] }}>
    <path d="M450 182H552V252L500 294L450 252Z" fill="#d43329" stroke="#322527" strokeWidth="6" />
    <path d="M450 182H500V238H450ZM500 238H552V252L500 294Z" fill="#edae25" />
    <path stroke="#fff" strokeWidth="12" d="M524 187V232M503 210H546M460 248H496M479 239V274" />
    <path stroke="#292529" strokeWidth="12" d="M460 185L479 237M481 183L499 237M509 242L521 269M530 239L535 254" />
    <Legend y={104} width={397} size={98} ink="#19191e" font="script">Maryland</Legend>
    <Legend y={444} width={479} size={65} ink="#19191e" font="script">www.maryland.gov</Legend>
  </SeriesPlate>;
}
