"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Rushmore } from "../internal/PreviousIllustrations.js";

export default function SouthDakotaRushmoreGoldPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="South Dakota" field={["#6dc1e1", "#fff9ee", "#ffebc3"]}
    serial={{ ink: "#3a648b", start: 65, end: 944, top: 149, bottom: 358, weight: 24 }} wells={[[826,389,124,78]]}>
    <Rushmore blue={false} />
    <Legend y={103} width={439} size={94} ink="#153b83" font="script">South Dakota</Legend>
    <Legend y={460} width={513} size={43} ink="#153b83" font="condensed">GREAT FACES. GREAT PLACES.</Legend>
  </SeriesPlate>;
}
