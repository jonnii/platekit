"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Waves } from "../internal/Landscape.js";

export default function VirginiaChesapeakeBayPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Virginia" field="#f6fffe"
    serial={{ ink: "#152a54", start: 254, end: 953, top: 161, bottom: 361, weight: 21 }} wells={[[53,65,98,30],[842,65,98,30]]}>
    {Array.from({ length: 27 }, (_, i) => <path key={i} transform={`translate(${i*40} 410)`}
      d={`M0 0Q-24 -26 9 -${i*13%45+24}L15 -15Z`} fill="#4ba775" />)}
    <g transform="translate(137 300) rotate(-20)">
      <path fill="none" d="M-54 1L-99 16L-109 51M-48 12L-84 45L-87 73M58 1L90 30L109 65M42 21L62 52L60 77M-59 0Q-118 -39 -96 -72M56 -4Q104 -48 81 -82" stroke="#1767a7" strokeWidth="10" />
      <path fill="#225e9f" d="M-75 -12L-42 -51L49 -51L82 5L2 43Z" />
      <path fill="#82bc83" d="M-60 -9Q-11 -74 61 -9Q-12 50 -60 -9Z" />
      <path fill="#1f64a6" d="M-97 -53L-120 -118L-94 -96L-68 -124L-75 -65ZM82 -55L67 -100L98 -122L90 -84L115 -96Z" />
    </g>
    <Waves y={420} ink="#d7f4fa" />
    <Legend y={112} width={475} size={94} ink="#153b83" font="serif">VIRGINIA</Legend>
    <Legend y={456} width={506} size={29} ink="#153b83" font="serif">FRIEND OF THE CHESAPEAKE</Legend>
  </SeriesPlate>;
}
