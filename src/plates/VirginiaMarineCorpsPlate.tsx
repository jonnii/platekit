"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Star } from "../internal/BaselinePlate.js";
import { Anchor } from "../internal/Landscape.js";

export default function VirginiaMarineCorpsPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Virginia" field="#fffefd"
    serial={{ ink: "#152a54", start: 249, end: 937, top: 157, bottom: 356, weight: 21 }} wells={[[53,65,98,30],[842,65,98,30]]}>
    <circle cx="131" cy="272" r="70" fill="#be7e3d" />
    <circle cx="131" cy="272" r="62" fill="#fff" />
    <circle cx="131" cy="272" r="53" stroke="#be7e3d" strokeDasharray="4 5" strokeWidth="8" fill="none" />
    <Star x={131} y={272} size={70} fill="#be7e3d" />
    <path fill="#ae5e26" d="M45 174L116 169L142 152L171 171L223 176L165 199H111Z" />
    <g transform="rotate(36 137 256)">
      <Anchor x={137} y={256} size={172} ink="#975722" />
    </g>
    <Legend y={452} width={445} size={54} ink="#b32227" font="serif">SEMPER FIDELIS</Legend>
    <Legend y={112} width={475} size={94} ink="#153b83" font="serif">VIRGINIA</Legend>
  </SeriesPlate>;
}
