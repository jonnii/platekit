"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function DelawareStainlessSteelPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Delaware" field="#161515" rim="#494539"
    serial={{ ink: "#d5d2c9", start: 66, end: 939, top: 127, bottom: 368, weight: 31 }}>
    <Legend y={88} width={500} size={67} ink="#d5d2c9" weight={500}>DELAWARE</Legend>
  </SeriesPlate>;
}
