"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Star } from "../internal/BaselinePlate.js";

export default function KansasStateSealPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Kansas" field={["#788eab", "#c6d7e5", "#e5e7e4"]}
    serial={{ ink: "#193556", start: 70, end: 940, top: 174, bottom: 401, weight: 23, gap: [444, 567] }} wells={[[32,38,112,110],[849,37,109,100]]}>
    <g fill="none" stroke="#8ea3ba" opacity=".77">
      <circle cx="626" cy="652" r="502" strokeWidth="13" /><circle cx="626" cy="652" r="481" strokeWidth="20" strokeDasharray="3 5" />
      <circle cx="626" cy="652" r="433" strokeWidth="43" strokeDasharray="6 6 15 3" />
      <circle cx="626" cy="652" r="400" strokeWidth="9" />
      <path d="M252 462Q419 383 530 453T959 432" strokeWidth="13" />
    </g>
    {Array.from({ length: 13 }, (_, i) => <Star key={i} x={375+36*i} y={301+2*(i-6)**2} size={20} fill="#8da7bf" />)}
    <Legend y={111} width={529} size={99} ink="#162941" font="serif">KANSAS</Legend>
  </SeriesPlate>;
}
