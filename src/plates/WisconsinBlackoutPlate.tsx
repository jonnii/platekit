"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function WisconsinBlackoutPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Wisconsin" field="#242123" rim="#fff"
    serial={{ ink: "#fff", start: 30, end: 970, top: 149, bottom: 378, weight: 31, split: [3, 4], gap: [420, 517], separator: <rect x={430} y={236} width={77} height="22" rx="4" fill="#fff" /> }}>
    <Legend y={103} width={538} size={81} ink="#fff" weight={900}>WISCONSIN</Legend>
  </SeriesPlate>;
}
