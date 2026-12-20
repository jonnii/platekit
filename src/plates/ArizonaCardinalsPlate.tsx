"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function ArizonaCardinalsPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Arizona" field="#251f21"
    serial={{ ink: "#fff", start: 276, end: 935, top: 180, bottom: 360, weight: 22 }} wells={[[836,38,122,85]]}>
    <path fill="#9b0035" d="M0 97Q156 135 181 247L249 321L147 308L93 371L0 288Z" stroke="#fdfdfc" strokeWidth="8" />
    <path fill="#ffb413" d="M154 231L239 313L144 287L111 337Z" />
    <path fill="#151518" d="M34 193L167 233L130 287L79 269Z" />
    <path fill="white" d="M72 211L132 231Q100 269 72 211Z" />
    <Legend y={92} width={468} size={72} ink="#fff" font="sans">ARIZONA</Legend>
    <Legend y={450} width={461} size={40} ink="#fff" font="sans">CARDINALS</Legend>
  </SeriesPlate>;
}
