"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function CaliforniaBluePlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="California" field="#112d77"
    serial={{ ink: "#f5c333", start: 79, end: 926, top: 194, bottom: 393, weight: 24, gap: [421, 566], reserveGap: true }} wells={[[43,46,126,70],[834,46,126,70]]}>
    <Legend y={128} width={518} size={67} ink="#ffcd44" font="condensed">CALIFORNIA</Legend>
  </SeriesPlate>;
}
