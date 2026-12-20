"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Rockies } from "../internal/ColoradoRange.js";

export default function ColoradoColumbinePlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Colorado" field={["#427aa3", "#abc0c8", "#c6ccd3"]}
    serial={{ ink: "#18111b", start: 49, end: 953, top: 185, bottom: 380, weight: 27, gap: [391,617], reserveGap: true }}>
    <Rockies />
    <Legend y={98} width={454} size={72} ink="#d4d5d8" outline="#293443">COLORADO</Legend>
    <path fill="#653775" d="M0 456H1000V500H0Z" />
    <g transform="translate(504 279) scale(.88)" strokeWidth="5" strokeLinejoin="round">
      {[0,72,144,216,288].map(angle => <g key={angle} transform={`rotate(${angle})`}>
        <path fill="#7a78bd" stroke="#30326a" d="M-8 4Q-62 -42 -22 -106Q-14 -86 15 -76Q40 -66 29 -37L14 2Z" />
        <path fill="#eeecee" stroke="#4f568a" d="M-5 -2C-37 -34 -7 -78 11 -54Q32 -36 8 2Z" />
      </g>)}
      <circle r="17" stroke="#ac7322" fill="#efc54b" />
    </g>
    <Legend y={435} width={314} size={49} ink="#191522" font="condensed">RESPECT LIFE</Legend>
  </SeriesPlate>;
}
