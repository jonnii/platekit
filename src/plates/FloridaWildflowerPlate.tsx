"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Bloom, Butterfly } from "../internal/Wildlife.js";
import { Hills } from "../internal/Landscape.js";

export default function FloridaWildflowerPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Florida" field={["#67acc4", "#bbd8d7", "#eddfbc"]}
    serial={{ ink: "#191821", start: 51, end: 945, top: 149, bottom: 360, weight: 24, gap: [383, 610], reserveGap: true }} wells={[[837,37,118,66]]}>
    <Hills y={396} ink="#adc696" />
    <Bloom x={513} y={285} size={155} ink="#f4bb26" />
    <Bloom x={562} y={212} size={93} ink="#db4d7b" />
    <Butterfly x={457} y={196} size={110} ink="#ef8c10" />
    <Legend y={98} width={435} size={77} ink="#191821" font="sans">FLORIDA</Legend>
    <Legend y={454} width={471} size={44} ink="#191821" font="sans">STATE WILDFLOWER</Legend>
  </SeriesPlate>;
}
