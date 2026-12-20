"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Waves } from "../internal/Landscape.js";

export default function OregonTrailPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Oregon" field={["#0073c6", "#ebd2aa", "#ae8d40", "#1bbfb8", "#12886b"]}
    serial={{ ink: "#19191e", start: 50, end: 951, top: 123, bottom: 343, weight: 24, gap: [423,571] }} wells={[[42,393,121,76],[841,393,120,76]]}>
    <Waves y={344} ink="#1cb19d" />
    <path fill="#e8e1d0" stroke="#675845" strokeWidth="7" d="M323 263V154Q321 86 390 96L641 115L680 250Z" />
    <path fill="none" stroke="#836f46" strokeWidth="6" d="M398 247V98M508 245V109M596 251V116M300 282H687" />
    {[387,621].map(x => <g key={x} transform={`translate(${x} 325)`} stroke="#645434" strokeWidth="5" fill="none">
      <circle r="63" /><path d="M-63 0H63M0 -63V63M-45 -45L45 45M-45 45L45 -45" />
    </g>)}
    <Legend y={91} width={459} size={85} ink="#fff" font="serif">OREGON</Legend>
    <Legend y={458} width={365} size={83} ink="#fff" font="serif">TRAIL</Legend>
  </SeriesPlate>;
}
