"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Waves } from "../internal/Landscape.js";

export default function FloridaWildDolphinsPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Florida" field={["#f6e456", "#d93c1d", "#347daf", "#1e69a7"]}
    serial={{ ink: "#131315", start: 383, end: 961, top: 145, bottom: 369, weight: 26 }} wells={[[837,37,118,66]]}>
    <circle cx="249" cy="301" r="87" fill="#ffdb51" />
    <Waves y={291} ink="#498fc5" /><Waves y={360} ink="#24609d" />
    <path fill="#92a4a8" stroke="#2d373e" strokeWidth="6" d="M117 396Q21 318 48 222L13 170L83 184Q190 68 292 156L348 190L268 189Q187 185 148 260L198 286L131 279Q99 329 151 390L228 353L187 416L243 448L133 425Z" />
    <path fill="#dde0d9" d="M139 389Q49 295 114 211Q176 148 278 173Q105 183 114 323Z" />
    <circle cx="261" cy="161" r="6" />
    <Legend y={100} width={399} size={76} ink="#131315">FLORIDA</Legend>
    <Legend y={453} width={613} size={38} ink="#ffdf85">Protect Wild Dolphins</Legend>
  </SeriesPlate>;
}
