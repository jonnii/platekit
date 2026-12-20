"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend, Stack } from "../internal/SeriesPlate.js";
import { Hills } from "../internal/Landscape.js";

export default function NewHampshireMoosePlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="New Hampshire" field={["#e7e4db", "#bcd9ef", "#e9e9e4", "#c5d4d7"]}
    serial={{ ink: "#075154", start: 377, end: 960, top: 124, bottom: 320, weight: 28 }} wells={[[39,376,103,90],[860,370,97,92]]}>
    <Hills y={160} ink="#9ac4e4" /><Hills y={263} ink="#e2e1d8" />
    <path fill="#365441" d="M0 307L57 282L92 299L140 273L201 311L274 302L244 350L163 337L47 392H0Z" />
    <g transform="translate(13 0) scale(1 .84)"><path fill="#8c5134" d="M36 285Q45 221 112 236L163 203L209 219L257 262L235 286L198 263L175 325L160 392H145L146 315L82 304L63 393H45L55 314L28 334Z" />
    <path fill="#593a2d" d="M205 244L232 263L223 260L231 277L249 267L241 280L257 273L238 296L198 271L170 306L130 306L135 395H126L109 306L73 310L39 385H30L50 277L85 293L146 282Z" />
    <path d="M205 227Q124 215 125 132L153 178L141 115L175 171L180 131L188 191L214 222L251 157L260 108L264 158L281 121L274 191L251 211Z" fill="#ac7953" stroke="#723f2a" strokeWidth="4" />
    <circle cx="214" cy="237" r="5" fill="#191415" />
    </g>
    <Stack x={303} code="CH" ink="#005261" size={74} />
    <Legend y={456} width={447} size={79} ink="#213d34" font="serif">HAMPSHIRE</Legend>
    <Legend y={380} width={220} size={73} ink="#213d34" font="script">New</Legend>
    <Legend y={87} width={530} size={65} ink="#253a36">LIVE FREE OR DIE</Legend>
  </SeriesPlate>;
}
