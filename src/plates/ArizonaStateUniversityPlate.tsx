"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function ArizonaStateUniversityPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Arizona" field="#0d0d0d"
    serial={{ ink: "#c8932f", start: 264, end: 968, top: 159, bottom: 371, weight: 22 }} wells={[[836,38,122,85]]}>
    <path fill="#da9f27" d="M112 438L102 251L47 122L97 161L125 222L123 137L154 68L182 131L168 223L192 160L235 130L178 263L147 434L136 251Z" />
    <path fill="none" d="M68 147L125 252L144 117L148 252L214 153" stroke="#721c2e" strokeWidth="11" />
    <Legend y={92} width={468} size={72} ink="#dba83b" font="sans">ARIZONA</Legend>
    <Legend y={450} width={495} size={40} ink="#dba83b" font="sans">Arizona State University</Legend>
  </SeriesPlate>;
}
