"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function FloridaTampaBayBuccaneersPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Florida" field="#222827"
    serial={{ ink: "#fff", start: 387, end: 961, top: 145, bottom: 369, weight: 26 }} wells={[[837,37,118,66]]}>
    <path d="M58 412L342 126" stroke="#c9af86" strokeWidth="16" />
    <path fill="#ae2131" stroke="#151618" strokeWidth="7" d="M342 126Q241 190 171 143Q99 118 43 195L81 194L36 263Q104 226 184 295L256 282Z" />
    <path d="M141 254L238 185M139 190L230 265" stroke="#e7dbbf" strokeWidth="10" />
    <path fill="#ede7d7" d="M162 227Q112 162 188 166Q247 169 214 223L210 242H165Z" />
    <path d="M150 192L179 199L170 212L156 203ZM218 192L196 199L208 211Z" />
    <Legend y={100} width={399} size={76} ink="#fff">FLORIDA</Legend>
  </SeriesPlate>;
}
