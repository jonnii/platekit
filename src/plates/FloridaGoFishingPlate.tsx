"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Fish } from "../internal/Wildlife.js";
import { Waves } from "../internal/Landscape.js";

export default function FloridaGoFishingPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Florida" field={["#67acc4", "#bbd8d7", "#eddfbc"]}
    serial={{ ink: "#b03338", start: 380, end: 943, top: 149, bottom: 360, weight: 24 }} wells={[[837,37,118,66]]}>
    <Waves y={334} ink="#5ab4ce" />
    <Waves y={405} ink="#c6d9a0" />
    <Fish x={24} y={126} size={329} ink="#238469" />
    <Legend y={98} width={435} size={77} ink="#af2e31" font="sans">FLORIDA</Legend>
    <Legend y={454} width={471} size={44} ink="#af2e31" font="sans">GO FISHING</Legend>
  </SeriesPlate>;
}
