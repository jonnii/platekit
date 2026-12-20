"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend, Stack } from "../internal/SeriesPlate.js";
import { Forest } from "../internal/Landscape.js";

export default function OregonSmokeyBearPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Oregon" field={["#eef0df", "#194136", "#102f2a", "#102f2a"]}
    serial={{ ink: "#fff", start: 303, end: 949, top: 156, bottom: 367, weight: 23 }} wells={[[41,382,139,83],[819,382,140,83]]}>
    <Forest y={166} ink="#194136" />
    <path fill="#864f30" d="M0 25H211L310 149L196 197L177 315L0 363Z" />
    <path fill="#f0dfbd" d="M0 214L92 205L165 298L90 326L0 289Z" />
    <circle cx="99" cy="201" r="16" fill="#191821" />
    <path fill="#bd7531" d="M17 36H178L274 126H15Z" />
    <path fill="none" d="M15 87L238 88" stroke="#41281c" strokeWidth="16" />
    <rect x="0" y="389" width="1000" height="111" fill="#102f2a" rx="0" />
    <Legend y={96} width={347} size={94} ink="#143732" font="serif" outline="#f7f8ee">Oregon</Legend>
    <Stack code="SB" x={239} ink="#fff" size={91} />
    <Legend y={452} width={411} size={37} ink="#fff" font="sans">KEEP OREGON GREEN</Legend>
  </SeriesPlate>;
}
