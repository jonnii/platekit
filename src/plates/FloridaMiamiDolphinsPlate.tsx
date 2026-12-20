"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Dolphin } from "../internal/Coastal.js";

export default function FloridaMiamiDolphinsPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Florida" field="#00828c"
    serial={{ ink: "#fff", start: 380, end: 943, top: 149, bottom: 360, weight: 24 }} wells={[[837,37,118,66]]}>
    {Array.from({ length: 16 }, (_, i) => <path key={i} transform={`translate(191 248) rotate(${i*22.5})`}
      d="M0 0L-23 -117H23Z" fill="#f58429" />)}
    <circle cx="191" cy="248" r="94" fill="#ef671c" />
    <circle cx="191" cy="248" r="80" fill="#fff" />
    <Dolphin x={40} y={173} size={284} ink="#006877" />
    <Legend y={98} width={435} size={77} ink="#fff" font="sans">FLORIDA</Legend>
    <Legend y={454} width={384} size={44} ink="#ff8224" font="sans">MIAMI Dolphins</Legend>
  </SeriesPlate>;
}
