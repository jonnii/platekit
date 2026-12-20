"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Star } from "../internal/BaselinePlate.js";

export default function ArizonaFirstResponderPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Arizona" field="#2c2b28" rim="#eeeae4"
    serial={{ ink: "#f0ecdf", start: 98, end: 875, top: 143, bottom: 353, weight: 26 }} wells={[[839,26,130,98]]}>
    <g opacity=".8">
      {[0,1,2,3,4,5,6].map(i => <rect key={i} x={i<4?430:0} y={36+i*66} width="1000" height="29" fill={i===3?"#be2421":"#484944"} />)}
      {Array.from({ length: 35 }, (_, i) => <Star key={i} x={41+i%7*58} y={39+Math.floor(i/7)*50} size={26} fill="#e2e0d9" />)}
    </g>
    <rect y="226" width="1000" height="18" fill="#2865a3" />
    <Legend y={95} width={485} size={77} ink="#fff">ARIZONA</Legend>
    <Legend y={462} width={395} size={36} ink="#fff" font="condensed">SUPPORTING PUBLIC SAFETY</Legend>
  </SeriesPlate>;
}
