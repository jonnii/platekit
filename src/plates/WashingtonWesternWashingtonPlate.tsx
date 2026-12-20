"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function WashingtonWesternWashingtonPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Washington" field="#065c80"
    serial={{ ink: "#dfd741", start: 444, end: 951, top: 182, bottom: 395, weight: 22 }} wells={[[694,56,117,83],[811,56,117,83]]}>
    <circle cx="176" cy="302" r="86" fill="#152a54" />
    <path fill="white" d="M145 371L131 309L61 253L81 185L83 246L137 260L184 226L220 253L263 223L267 168L285 221L224 294L207 364L175 391Z" />
    <path fill="#152a54" d="M136 295L213 285L185 346L178 315Z" />
    <Legend y={224} width={70} size={62} ink="#dfd741" x={337}>W</Legend>
    <Legend y={297} width={70} size={62} ink="#dfd741" x={337}>W</Legend>
    <Legend y={370} width={70} size={62} ink="#dfd741" x={337}>U</Legend>
    <Legend y={134} width={546} size={77} ink="#dfd741" x={346}>WASHINGTON</Legend>
    <Legend y={463} width={603} size={39} ink="#dfd741" font="sans">WESTERN WASHINGTON UNIVERSITY</Legend>
  </SeriesPlate>;
}
