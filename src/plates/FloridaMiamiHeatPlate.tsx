"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function FloridaMiamiHeatPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Florida" field="#090909"
    serial={{ ink: "#fff", start: 383, end: 961, top: 145, bottom: 369, weight: 26 }} wells={[[837,37,118,66]]}>
    <ellipse cx="157" cy="233" rx="119" ry="33" fill="none" stroke="#d8dfde" strokeWidth="13" transform="rotate(-8 157 233)" />
    <path fill="#007aa3" d="M160 102Q232 195 115 258Q25 323 142 399Q94 350 187 300Q273 224 194 151Q211 215 163 233Q206 183 160 102Z" />
    <path d="M184 222Q144 290 125 305Q74 335 125 381M177 245Q199 306 130 357" stroke="#111" strokeWidth="9" fill="none" />
    <Legend y={100} width={399} size={76} ink="#e22786">FLORIDA</Legend>
    <Legend y={453} width={502} size={52} ink="#d02c7d">KASEYA CENTER</Legend>
  </SeriesPlate>;
}
