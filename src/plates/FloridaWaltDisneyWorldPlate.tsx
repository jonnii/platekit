"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { FLORIDA_DIES } from "../internal/floridaDies.js";

const stars = [
  [81, 132, 22], [85, 89, 12], [124, 96, 11], [158, 130, 13], [138, 167, 18],
  [167, 189, 9], [194, 160, 14], [277, 157, 17], [296, 123, 12], [325, 105, 11],
  [57, 182, 10], [40, 213, 10], [74, 199, 13], [113, 210, 10], [141, 227, 9], [193, 224, 8],
  [85, 262, 14], [69, 294, 11], [51, 322, 10], [278, 212, 15], [313, 256, 17], [311, 185, 12],
];

export default function FloridaWaltDisneyWorldPlate(props: PlateProps) {
  const field = useId();
  const castle = useId();
  return <SeriesPlate {...props} jurisdiction="Florida" field={`url(#${field})`}
    serial={{ stampedFace: FLORIDA_DIES, square: true, ink: "#def4f1", start: 380, end: 956, top: 147, bottom: 363, weight: 24 }}
    wells={[[837,40,122,72]]}>
    <defs>
      <linearGradient id={field} gradientUnits="userSpaceOnUse" x1="150" y1="55" x2="870" y2="337">
        <stop stopColor="#091376" /><stop offset=".27" stopColor="#081b7c" />
        <stop offset=".46" stopColor="#0a488d" /><stop offset=".66" stopColor="#1185b4" />
        <stop offset=".85" stopColor="#0794bd" /><stop offset="1" stopColor="#0c9ac3" />
      </linearGradient>
      <linearGradient id={castle} x1=".4" x2=".7" y2="1">
        <stop stopColor="#1c9dc2" /><stop offset=".5" stopColor="#0b99c2" /><stop offset="1" stopColor="#0998be" />
      </linearGradient>
    </defs>
    <path fill={`url(#${castle})`} d="M40 495V454L50 442V421L44 418L57 382L70 419L66 424V440L83 437V390
      L91 385L90 361L83 359L102 311L120 357L113 362L114 374L128 375V335L139 325L137 310L130 307
      L149 258L162 289L177 225H206L220 275V180L211 176L232 94L239 68L243 43L248 58L269 63L246 68L246 81
      L262 177L255 183V269L267 293L279 257L299 312L292 317V361L305 361L302 345L296 343L312 302L331 342
      L325 347L325 372L340 398L334 405V422L345 417V495H211V456Q209 432 194 426Q180 429 175 456V495Z" />
    <path fill="#126a9e" opacity=".72" d="M233 211H240V261H233ZM228 287H247V323H228ZM141 337H147V360H141Z
      M279 341H284V362H279ZM105 375H111V399H105ZM306 384H314V405H306Z" />
    <g fill="#8adbe3" opacity=".77">
      {stars.map(([x,y,s]) => <path key={x * 1000 + y} transform={`translate(${x} ${y}) scale(${s / 12})`}
        d="M0-7L1.2-1.3 5 0 1.1 1.2 0 7-1.1 1.2-5 0-1.2-1.3Z" />)}
    </g>
    <Legend y={90} width={404} size={73} ink="#e4f4ed" weight={800}>FLORIDA</Legend>
    <Legend y={445} width={337} size={54} ink="#a9dce7" font="script" x={509}>Walt Disney World</Legend>
  </SeriesPlate>;
}
