"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Pine } from "../internal/BaselinePlate.js";
import { Waves } from "../internal/Landscape.js";

export default function MinnesotaLoonPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Minnesota" field={["#c4e9e6", "#ecf1ec", "#c9e3ee", "#1d6597"]}
    serial={{ ink: "#11477b", start: 306, end: 943, top: 154, bottom: 366, weight: 26 }} wells={[[36,389,115,84],[843,389,114,81]]}>
    <path fill="#dd8751" d="M0 151L125 117L318 162L518 95L622 121L830 73L984 117V208L643 164L0 245Z" />
    <Pine x={846} y={36} size={98} fill="#226947" /><Pine x={923} y={17} size={132} fill="#237755" />
    <path d="M265 150Q518 202 744 149L961 136V354L493 320L263 381Z" fill="#ecf4f5" />
    <Waves y={408} ink="#4083a6" />
    <path fill="#131c24" d="M0 260L97 274Q70 120 166 129L211 141L300 124L212 167Q147 169 191 272Q274 343 116 363L0 350Z" />
    <path d="M99 220L165 212L172 228L106 239ZM134 280Q192 284 205 327L115 351Z" fill="#fff" />
    <circle cx="173" cy="146" r="7" fill="#dc4043" />
    <path stroke="#fff" strokeDasharray="6 6" strokeWidth="41" d="M4 309L115 327" />
    <Legend y={90} width={440} size={93} ink="#161414" font="serif">Minnesota</Legend>
    <Legend y={90} width={171} size={27} ink="#161414" font="serif" x={175}>R E I N V E S T   I N</Legend>
    <Legend y={448} width={375} size={45} ink="#fff" font="serif">CRITICAL HABITAT</Legend>
  </SeriesPlate>;
}
