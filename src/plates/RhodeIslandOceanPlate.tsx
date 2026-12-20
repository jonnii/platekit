"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Anchor } from "../internal/Landscape.js";

export default function RhodeIslandOceanPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Rhode Island" field="#defaff" rim="#f5f5ee"
    serial={{ ink: "#102c56", start: 60, end: 940, top: 147, bottom: 371, weight: 22 }} wells={[[831,382,116,82]]}>
    <path d="M20 311Q89 274 154 311Q85 316 146 337Q166 343 212 312T348 310Q283 318 343 337Q364 343 407 312T545 310Q478 318 541 337Q567 343 610 312T748 310Q678 318 741 337Q765 343 808 312T979 310V480H20Z" fill="#c1f2fd" />
    <Anchor x={101} y={67} size={85} ink="#173355" />
    <Legend y={103} width={520} size={88} ink="#0b3159" font="serif" weight={500}>Rhode Island</Legend>
    <Legend y={460} width={409} size={91} ink="#0b3159" font="script">Ocean State</Legend>
  </SeriesPlate>;
}
