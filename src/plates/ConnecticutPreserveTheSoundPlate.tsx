"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Waves } from "../internal/Landscape.js";

export default function ConnecticutPreserveTheSoundPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Connecticut" field={["#51a9dc", "#d7e4f1", "#f6f2ec", "#2aa2dd"]}
    serial={{ ink: "#162957", start: 223, end: 849, top: 145, bottom: 340, weight: 33 }}>
    <Waves y={396} ink="#49a8da" />
    <path fill="#f3f2e8" stroke="#222438" strokeWidth="6" d="M47 366L67 164H133L159 366ZM57 161V145H145V161ZM74 145V94L100 69L127 94V145Z" />
    <path fill="#212337" d="M0 399L19 347L67 329L135 357L174 328L239 399ZM82 96H119V133H82ZM82 210H102V238H82ZM87 300H108V337H87Z" />
    <path stroke="#345b40" fill="none" strokeWidth="7" d="M951 458Q919 355 886 323M943 463L936 196M962 453L976 297M927 457L864 373" />
    <Legend x={911} y={338} width={73} size={247} ink="#19273f" font="condensed">J</Legend>
    <Legend y={94} width={510} size={83} ink="#162957" font="condensed">CONNECTICUT</Legend>
    <Legend y={450} width={471} size={51} ink="#162957" font="condensed">PRESERVE THE SOUND</Legend>
  </SeriesPlate>;
}
