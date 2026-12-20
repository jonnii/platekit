"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function NewBrunswickPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="New Brunswick" field={["#b1c9dd", "#fff", "#f6f7f6"]}
    serial={{ ink: "#ba1331", start: 48, end: 955, top: 160, bottom: 385, weight: 31, gap: [442, 564], reserveGap: true }} wells={[[834,26,134,81]]}>
    <path d="M0 145Q453 19 1000 110" fill="none" stroke="#e0a34f" strokeWidth="12" />
    <path d="M453 84L475 36L488 43L497 24L522 51L510 86L497 60Z" fill="#b01c3a" />
    <Legend y={79} width={80} size={35} ink="#113545" font="serif" x={393}>New</Legend>
    <Legend y={79} width={119} size={32} ink="#113545" font="serif" x={582}>Nouveau</Legend>
    <Legend y={119} width={324} size={54} ink="#113545" font="serif">Brunswick</Legend>
    <Legend y={148} width={196} size={28} ink="#103042">C A N A D A</Legend>
  </SeriesPlate>;
}
