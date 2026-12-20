"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function FloridaUniversityOfFloridaPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Florida" field="#10206e"
    serial={{ ink: "#fff", start: 378, end: 961, top: 145, bottom: 369, weight: 26 }} wells={[[837,37,118,66]]}>
    <ellipse cx="199" cy="255" rx="140" ry="87" fill="#ef5423" /><ellipse cx="199" cy="255" rx="126" ry="74" fill="#152e64" />
    <path fill="#198154" stroke="#fff" strokeWidth="5" d="M81 258L109 201L151 188L183 210L236 213L309 236L295 255L180 251L170 269L282 278L261 299L144 298Z" />
    <path d="M159 243L188 275L208 254L224 271L238 252L254 266L264 250" fill="none" stroke="white" strokeWidth="7" />
    <circle cx="157" cy="217" r="9" fill="#fff" />
    <Legend y={100} width={399} size={76} ink="#f45120">FLORIDA</Legend>
  </SeriesPlate>;
}
