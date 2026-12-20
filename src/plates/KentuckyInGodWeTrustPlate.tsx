"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function KentuckyInGodWeTrustPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Kentucky" field={["#f2eeea", "#f3efee", "#d0dfec", "#89b9d2", "#2598ce"]}
    serial={{ ink: "#113357", start: 73, end: 930, top: 149, bottom: 370, weight: 26 }} wells={[[249,399,502,67],[831,384,120,93]]}>
    <rect x="256" y="399" width="479" height="66" rx="7" fill="#1b4589" />
    <Legend y={69} width={257} size={64} ink="#153867" font="script">Kentucky</Legend>
    <Legend y={132} width={444} size={49} ink="#153867" font="serif">In God We Trust</Legend>
  </SeriesPlate>;
}
