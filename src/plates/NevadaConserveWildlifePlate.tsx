"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend, Stack } from "../internal/SeriesPlate.js";

export default function NevadaConserveWildlifePlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Nevada" field={["#dce1eb", "#ffffff", "#edf4f7"]}
    serial={{ ink: "#161414", start: 426, end: 897, top: 160, bottom: 369, weight: 38 }}>
    <path d="M49 105L76 170L147 215L129 175L92 148L93 91L105 151L148 169L187 216L219 169L254 129L248 64L275 124L290 91L277 155L235 193L216 233L145 244L62 177Z" fill="#927353" />
    <path fill="#81563c" d="M20 500L46 305Q61 251 139 253L79 209L94 193L155 222L203 222L279 186L270 219L232 249L217 327L191 357L173 420L165 500Z" />
    <path d="M137 241L180 265L217 240L201 293L210 331L177 350L148 320L163 295Z" fill="#d7bb92" />
    <path d="M138 253L160 258L149 270ZM213 253L213 268L198 262ZM154 318Q184 297 205 316L196 332H167Z" fill="#211c1c" />
    <Legend y={98} width={467} size={88} ink="#161414" font="serif">NEVADA</Legend>
    <Legend y={454} width={460} size={43} ink="#161414" font="serif">CONSERVE WILDLIFE</Legend>
    <Stack code="CW" x={380} ink="#111" />
  </SeriesPlate>;
}
