"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function MichiganGreatLakeStatePlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Michigan" field="#080909"
    serial={{ ink: "#fff", start: 100, end: 899, top: 122, bottom: 346, weight: 31 }} wells={[[866,426,77,28]]}>
    <Legend y={90} width={442} size={65} ink="#fff">MICHIGAN</Legend>
    <Legend y={413} width={350} size={42} ink="#fff">GREAT LAKE</Legend>
    <Legend y={461} width={176} size={45} ink="#fff">STATE</Legend>
  </SeriesPlate>;
}
