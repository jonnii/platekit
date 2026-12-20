"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function MichiganGreatLakesPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Michigan" field="#134995"
    serial={{ ink: "#fff", start: 100, end: 899, top: 122, bottom: 369, weight: 31 }} wells={[[866,426,77,28]]}>
    <Legend y={90} width={442} size={65} ink="#fff">MICHIGAN</Legend>
    <Legend y={448} width={421} size={47} ink="#fff">GREAT LAKES</Legend>
  </SeriesPlate>;
}
