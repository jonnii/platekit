"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function CaliforniaGoldenStatePlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="California" field="#efe9cd"
    serial={{ ink: "#162253", start: 80, end: 925, top: 186, bottom: 382, weight: 24 }} wells={[[47,55,125,52],[830,55,125,52]]}>
    <rect x="0" y="81" width="1000" height="12" fill="#bb5831" rx="0" />
    <rect x="0" y="105" width="1000" height="10" fill="#e08a25" rx="0" />
    <rect x="0" y="128" width="1000" height="18" fill="#c67819" rx="0" />
    <rect x="216" y="18" width="568" height="100" fill="#efe9cd" rx="0" />
    <circle cx="516" cy="80" r="60" fill="#e39c35" />
    <Legend y={106} width={485} size={92} ink="#af251a" font="sans">CALIFORNIA</Legend>
    <Legend y={470} width={399} size={34} ink="#b77510" font="sans">The Golden State</Legend>
  </SeriesPlate>;
}
