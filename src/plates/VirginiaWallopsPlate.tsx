"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Waves } from "../internal/Landscape.js";

export default function VirginiaWallopsPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Virginia" field={["#bbc8d3", "#f7f8f9", "#b8cee5"]}
    serial={{ ink: "#152a54", start: 256, end: 876, top: 158, bottom: 342, weight: 21 }} wells={[[53,65,98,30],[842,65,98,30]]}>
    <circle cx="117" cy="271" r="81" fill="#153b83" />
    <Legend y={287} width={138} size={42} ink="#fff" font="serif" x={116}>NASA</Legend>
    <path fill="none" d="M31 334Q148 234 239 192" stroke="#b32227" strokeWidth="7" />
    <path fill="none" d="M57 179L175 335" stroke="#c1e3ee" strokeWidth="4" />
    <Waves y={464} ink="#407fb0" />
    <Legend y={439} width={443} size={30} ink="#191821" font="sans">WALLOPS FLIGHT FACILITY</Legend>
    <Legend y={112} width={475} size={94} ink="#153b83" font="serif">VIRGINIA</Legend>
  </SeriesPlate>;
}
