"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function WisconsinRetroPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Wisconsin" field="#ffdd04" rim="#fff"
    serial={{ ink: "#211f20", start: 30, end: 970, top: 149, bottom: 378, weight: 31, split: [3, 4], gap: [420, 517], separator: <rect x={430} y={236} width={77} height="22" rx="4" fill="#211f20" /> }}>
    <Legend y={103} width={538} size={81} ink="#211f20" weight={900}>WISCONSIN</Legend>
    <Legend y={463} width={609} size={49} ink="#211f20">AMERICA’S DAIRYLAND</Legend>
  </SeriesPlate>;
}
