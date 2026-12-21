"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Rockies } from "../internal/ColoradoRange.js";
import { ROUNDED_DIES } from "../internal/StampedSerial.js";
import type { RegistrationFace } from "../internal/registrationGlyphs.js";

const dies: RegistrationFace = {
  id: "colorado-columbine",
  glyphs: {
    ...ROUNDED_DIES.glyphs,
    0: [373, "M186 -662C36 -662 36 -38 186 -38C336 -38 336 -662 186 -662Z"],
    X: [373, "M68 -665L304 -35M304 -665L68 -35"],
  },
};

export default function ColoradoColumbinePlate(props: PlateProps) {
  const sky = useId();
  return <SeriesPlate {...props} jurisdiction="Colorado" field={["#427aa3", "#abc0c8", "#c6ccd3"]}
    serial={{ ink: "#18111b", start: 43, end: 957, top: 180, bottom: 394, weight: 26, stampedFace: dies, gap: [376,625], reserveGap: true }}>
    <defs><linearGradient id={sky} x1="0" x2="1" y1=".15" y2=".28">
      <stop stopColor="#1269a4" /><stop offset=".22" stopColor="#5f8caa" />
      <stop offset=".49" stopColor="#9aadb7" /><stop offset=".78" stopColor="#5286b0" /><stop offset="1" stopColor="#125b96" />
    </linearGradient></defs>
    <rect x="3" y="0" width="994" height="210" opacity="1" fill={`url(#${sky})`} />
    <g transform="translate(1 -1)"><Rockies /></g>
    <Legend y={98} width={454} size={72} ink="#d4d5d8" outline="#293443">COLORADO</Legend>
    <path fill="#653775" d="M0 451H1000V500H0Z" />
    <path stroke="#8b7291" strokeWidth="4" d="M0 451H1000" /><path stroke="#82828c" strokeWidth="5" opacity="1" d="M0 442Q435 445 1000 440" />
    <g transform="translate(504 279) scale(.88)" strokeWidth="5" strokeLinejoin="round">
      {[0,72,144,216,288].map(angle => <g key={angle} transform={`rotate(${angle})`}>
        <path fill="#7a78bd" stroke="#30326a" d="M-8 4Q-62 -42 -22 -106Q-14 -86 15 -76Q40 -66 29 -37L14 2Z" />
        <path fill="#eeecee" stroke="#4f568a" d="M-5 -2C-37 -34 -7 -78 11 -54Q32 -36 8 2Z" />
      </g>)}
      <circle r="17" stroke="#ac7322" fill="#efc54b" />
      <path d="M-8 -4L-6 5L-2 -7L2 7L7 -5L8 4" fill="none" stroke="#f7db7f" strokeWidth="2.6" strokeLinecap="round" />
    </g>
    <Legend y={435} width={318} size={48} ink="#191522" font="condensed">RESPECT LIFE</Legend>
  </SeriesPlate>;
}
