"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Hills } from "../internal/Landscape.js";

export default function HawaiiHaleakalaPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Hawaii" field={["#ee8940", "#fbe1bd", "#c6c1da", "#281f4b"]}
    serial={{ ink: "#f6f4f0", start: 310, end: 949, top: 135, bottom: 353, weight: 27 }} wells={[[840,23,127,93]]}>
    <Hills y={195} ink="#4a3866" /><Hills y={292} ink="#281e47" />
    <path fill="#27212b" d="M42 119Q42 67 87 66Q126 66 133 91L172 109L125 126L95 165L48 164Z" />
    <circle cx="78" cy="92" r="6" fill="#fcf2cf" />
    <path fill="#ead5ba" d="M0 118Q91 144 87 264Q64 311 147 342Q260 366 322 500H0Z" />
    <path d="M24 375Q227 285 293 471M24 413Q189 292 236 475" stroke="#c1a683" fill="none" strokeWidth="5" />
    <Legend y={78} width={270} size={55} ink="#fff">HAWAII</Legend>
    <Legend y={436} width={264} size={34} ink="#fff">ALOHA STATE</Legend>
    <Legend y={471} width={505} size={29} ink="#fff">HALEAKALĀ NATIONAL PARK</Legend>
    <g fill="none" stroke="#fff0d2" strokeWidth="4">
      <path d="M109 197H254V295L177 335L109 295Z" /><path d="M87 269H276M108 227H254" /></g>
    <Legend y={258} width={138} size={29} ink="#fff1c9" font="condensed" x={180}>SINCE 1916</Legend>
  </SeriesPlate>;
}
