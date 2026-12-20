"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function NewJerseyBluePlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="New Jersey" field="#567997"
    serial={{ ink: "#efd8a1", start: 72, end: 940, top: 154, bottom: 355, weight: 24, gap: [450, 552], reserveGap: true }} wells={[[835,30,120,108]]}>
    <Legend y={102} width={495} size={69} ink="#f1dda9" font="condensed">NEW JERSEY</Legend>
    <Legend y={455} width={522} size={58} ink="#f1dda9" font="condensed">GARDEN STATE</Legend>
    <path fill="#efd8a1" d="M504 181L541 199L517 234L532 262L518 297L478 338L451 288L492 253L484 220Z" />
  </SeriesPlate>;
}
