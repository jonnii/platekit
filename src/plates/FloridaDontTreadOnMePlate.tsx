"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function FloridaDontTreadOnMePlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Florida" field="#101013"
    serial={{ ink: "#fff", start: 380, end: 943, top: 149, bottom: 360, weight: 24 }} wells={[[837,37,118,66]]}>
    <path fill="#eebe15" d="M28 130Q113 106 338 140V359Q113 327 28 351Z" />
    <path fill="none" d="M107 263Q195 295 262 274Q262 255 180 256T135 226Q179 216 207 221T187 173L154 164L176 145" stroke="#1c2018" strokeWidth="14" />
    <Legend y={314} width={258} size={22} ink="#191821" x={182}>DON’T TREAD ON ME</Legend>
    <Legend y={98} width={435} size={77} ink="#f8df14" font="sans">FLORIDA</Legend>
    <Legend y={454} width={471} size={44} ink="#f8df14" font="sans">DON’T TREAD ON ME</Legend>
  </SeriesPlate>;
}
