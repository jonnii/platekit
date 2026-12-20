"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function IndianaBicentennialPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Indiana" field={["#f2f3f6", "#fff", "#fff", "#fff", "#ffda45"]}
    serial={{ ink: "#191821", start: 329, end: 934, top: 157, bottom: 356, weight: 24 }} wells={[[43,46,126,70],[834,46,126,70],[834,390,108,68]]}>
    <path fill="#213567" d="M100 182L135 159L239 155L222 266L168 332L89 362L108 302Z" />
    <Legend y={274} width={211} size={111} ink="#f9f9f9" font="serif" x={164} outline="#213567">200</Legend>
    <Legend y={95} width={458} size={81} ink="#414754" font="serif">INDIANA</Legend>
    <Legend y={437} width={490} size={36} ink="#343025" font="serif">BICENTENNIAL 1816-2016</Legend>
  </SeriesPlate>;
}
