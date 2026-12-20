"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Hills } from "../internal/Landscape.js";

export default function ArizonaInGodWeTrustPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Arizona" field={["#233566", "#4067a7", "#a7d4eb"]}
    serial={{ ink: "#fff", start: 275, end: 942, top: 172, bottom: 377, weight: 22 }} wells={[[836,38,122,85]]}>
    <circle cx="161" cy="422" r="52" fill="#eeb557" />
    <Hills y={460} ink="#2a313d" />
    <Legend y={142} width={69} size={43} ink="#fff" font="serif" x={120}>IN</Legend>
    <Legend y={189} width={134} size={43} ink="#fff" font="serif" x={120}>GOD</Legend>
    <Legend y={236} width={94} size={43} ink="#fff" font="serif" x={120}>WE</Legend>
    <Legend y={283} width={169} size={43} ink="#fff" font="serif" x={120}>TRUST</Legend>
    <Legend y={92} width={468} size={72} ink="#fff" font="sans">ARIZONA</Legend>
  </SeriesPlate>;
}
