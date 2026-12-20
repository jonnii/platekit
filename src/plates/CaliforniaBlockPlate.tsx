"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function CaliforniaBlockPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="California" field="#f5f5ef"
    serial={{ ink: "#15214f", start: 79, end: 919, top: 175, bottom: 386, weight: 24 }} wells={[[43,46,126,70],[834,46,126,70]]}>
    <Legend y={123} width={474} size={79} ink="#b12b27" font="condensed">CALIFORNIA</Legend>
  </SeriesPlate>;
}
