"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function IowaBlackoutPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Iowa" field="#211f20"
    serial={{ ink: "#fff", start: 57, end: 946, top: 151, bottom: 376, weight: 31, square: true }} wells={[[242,403,516,62]]}>
    <Legend y={115} width={235} size={102} ink="#fff" font="serif">Iowa</Legend>
  </SeriesPlate>;
}
