"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function VirginiaArmedForcesPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Virginia" field="#fafbfe"
    serial={{ ink: "#152a54", start: 195, end: 886, top: 162, bottom: 359, weight: 21 }} wells={[[53,65,98,30],[842,65,98,30]]}>
    <Legend y={198} width={51} size={67} ink="#b32227" x={100}>V</Legend>
    <Legend y={289} width={51} size={67} ink="#b32227" x={100}>E</Legend>
    <Legend y={380} width={51} size={67} ink="#b32227" x={100}>T</Legend>
    <Legend y={448} width={510} size={66} ink="#b32227" font="condensed">ARMED FORCES</Legend>
    <Legend y={112} width={475} size={94} ink="#153b83" font="serif">VIRGINIA</Legend>
  </SeriesPlate>;
}
