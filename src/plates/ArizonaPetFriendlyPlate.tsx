"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Cat, Dog } from "../internal/Wildlife.js";

export default function ArizonaPetFriendlyPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Arizona" field="#e2eaec"
    serial={{ ink: "#1d4337", start: 276, end: 957, top: 172, bottom: 374, weight: 22 }} wells={[[836,38,122,85]]}>
    <Cat x={121} y={222} size={125} ink="#d88f27" />
    <Dog x={34} y={153} size={116} ink="#3362a7" />
    <Legend y={91} width={461} size={65} ink="#9e3e48" font="sans">ARIZONA</Legend>
    <Legend y={450} width={414} size={40} ink="#153b83" font="sans">Pets enrich our lives</Legend>
  </SeriesPlate>;
}
