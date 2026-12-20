"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Birds } from "../internal/Landscape.js";

export default function MinnesotaMoosePlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Minnesota" field={["#c9e3ed", "#fff", "#fff", "#bcd9e6"]}
    serial={{ ink: "#161414", start: 306, end: 943, top: 154, bottom: 366, weight: 26 }} wells={[[36,389,115,84],[843,389,114,81]]}>
    <Birds x={757} y={64} ink="#3b4042" />
    <g transform="translate(-18 -4) scale(1.16)"><path fill="#8c5134" d="M36 285Q45 221 112 236L163 203L209 219L257 262L235 286L198 263L175 325L160 392H145L146 315L82 304L63 393H45L55 314L28 334Z" />
    <path fill="#593a2d" d="M205 244L232 263L223 260L231 277L249 267L241 280L257 273L238 296L198 271L170 306L130 306L135 395H126L109 306L73 310L39 385H30L50 277L85 293L146 282Z" />
    <path d="M205 227Q124 215 125 132L153 178L141 115L175 171L180 131L188 191L214 222L251 157L260 108L264 158L281 121L274 191L251 211Z" fill="#ac7953" stroke="#723f2a" strokeWidth="4" />
    <circle cx="214" cy="237" r="5" fill="#191415" />
    </g>
    <Legend y={90} width={440} size={93} ink="#161414" font="serif">Minnesota</Legend>
    <Legend y={90} width={171} size={27} ink="#161414" font="serif" x={175}>R E I N V E S T   I N</Legend>
    <Legend y={448} width={375} size={45} ink="#161414" font="serif">CRITICAL HABITAT</Legend>
  </SeriesPlate>;
}
