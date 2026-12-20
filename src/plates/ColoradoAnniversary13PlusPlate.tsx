"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Rockies } from "../internal/ColoradoRange.js";

export default function ColoradoAnniversary13PlusPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Colorado" field="#212c5a"
    serial={{ ink: "#211f20", start: 51, end: 946, top: 145, bottom: 356, weight: 24, gap: [394,614], reserveGap: true }}>
    <circle cx="161" cy="117" r="52" fill="#ffcf00" />
    <path d="M229 88A72 72 0 1 0 229 146" stroke="#b4202f" strokeWidth="46" fill="none" />
    <Rockies white />
    <Legend y={95} width={468} size={70} ink="#fff">COLORADO</Legend>
    <path fill="#202c60" d="M0 446H1000V500H0Z" />
    <path fill="#b32032" d="M0 435H1000V440H0Z" />
    <path d="M431 218L459 199L501 211L539 199L571 218Q537 238 563 292Q579 343 501 364Q424 349 440 292Q460 244 431 218Z"
      fill="#fed300" stroke="#eee" strokeWidth="8" />
    <path fill="#bb2536" d="M431 218L459 199L501 211L539 199L571 218L551 258H450Z" />
    <path fill="white" d="M442 234L469 216L488 228L509 214L535 234L550 225L560 237H443Z" />
    <path fill="#183355" d="M444 254H555L562 266H440Z" />
    <path d="M482 291L529 338M519 291L474 338M468 308L496 280M506 280L538 309" stroke="#201d1f" strokeWidth="10" />
    <Legend y={369} width={106} size={18} ink="#283155">1876 · 2026</Legend>
    <Legend y={428} width={530} size={39} ink="#211f20">THE CENTENNIAL STATE</Legend>
  </SeriesPlate>;
}
