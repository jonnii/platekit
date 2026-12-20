"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function IndianaBlackoutPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Indiana" field="#070707" rim="#fff"
    serial={{ ink: "#fff", start: 111, end: 889, top: 133, bottom: 381, weight: 32, square: true }} wells={[[39,32,131,74],[841,32,123,74]]}>
    <Legend y={99} width={390} size={76} ink="#fff" font="serif">INDIANA</Legend>
  </SeriesPlate>;
}
