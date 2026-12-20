"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Flag } from "../internal/Landscape.js";

export default function ArizonaFreedomPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Arizona" field="#ece0d8"
    serial={{ ink: "#162957", start: 88, end: 934, top: 148, bottom: 361, weight: 28 }} wells={[[839,26,130,98]]}>
    <g transform="rotate(-12 500 250) translate(-93 -65) scale(1.25)" opacity=".49"><Flag /></g>
    <Legend y={95} width={485} size={77} ink="#162957">ARIZONA</Legend>
    <Legend y={457} width={628} size={60} ink="#162957">• FREEDOM •</Legend>
  </SeriesPlate>;
}
