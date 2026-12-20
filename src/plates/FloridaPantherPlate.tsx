"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Cat } from "../internal/Wildlife.js";
import { Hills, Waves } from "../internal/Landscape.js";

export default function FloridaPantherPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Florida" field={["#273625", "#687453", "#453624"]}
    serial={{ ink: "#fff", start: 380, end: 943, top: 149, bottom: 360, weight: 24 }} wells={[[837,37,118,66]]}>
    <Hills y={186} ink="#263722" />
    <Cat x={42} y={138} size={177} ink="#c49a70" />
    <Cat x={187} y={218} size={122} ink="#ab8255" />
    <Waves y={392} ink="#3d3723" />
    <Legend y={98} width={435} size={77} ink="#fff" font="sans">FLORIDA</Legend>
    <Legend y={454} width={471} size={44} ink="#fff" font="sans">PROTECT THE PANTHER</Legend>
  </SeriesPlate>;
}
