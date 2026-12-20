"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function WashingtonUniversityPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Washington" field="#392064"
    serial={{ ink: "#fff", start: 343, end: 951, top: 182, bottom: 395, weight: 22 }} wells={[[694,56,117,83],[811,56,117,83]]}>
    <Legend y={365} width={278} size={275} ink="#aa9164" font="serif" x={175} outline="white">W</Legend>
    <Legend y={134} width={546} size={77} ink="#fff" x={346}>WASHINGTON</Legend>
    <Legend y={463} width={546} size={39} ink="#fff" font="sans">UNIVERSITY OF WASHINGTON</Legend>
  </SeriesPlate>;
}
