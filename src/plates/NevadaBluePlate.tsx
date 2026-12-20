"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function NevadaBluePlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Nevada" field="#153a81" rim="#edcd91"
    serial={{ ink: "#ead2a2", start: 86, end: 927, top: 155, bottom: 368, weight: 24 }} wells={[[829,48,125,83]]}>
    <Legend y={108} width={414} size={87} ink="#f5d598" font="sans">NEVADA</Legend>
    <rect x="244" y="399" width="508" height="63" fill="#eddaab" rx="0" />
  </SeriesPlate>;
}
