"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Rushmore } from "../internal/PreviousIllustrations.js";

export default function SouthDakotaRushmoreBluePlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="South Dakota" field={["#126ac1", "#c6e5fa", "#f8f9f7"]} rim="#114da2"
    serial={{ ink: "#142450", start: 65, end: 944, top: 149, bottom: 358, weight: 24, gap: [423, 564], reserveGap: true }} wells={[[826,389,124,78]]}>
    <Rushmore blue={true} />
    <Legend y={103} width={439} size={94} ink="#b32227" font="script">South Dakota</Legend>
    <Legend y={460} width={513} size={43} ink="#b32227" font="condensed">GREAT FACES. GREAT PLACES.</Legend>
  </SeriesPlate>;
}
