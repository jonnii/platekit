"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function ArizonaDiamondbacksPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Arizona" field="#655b58"
    serial={{ ink: "#fff", start: 267, end: 958, top: 167, bottom: 363, weight: 22 }} wells={[[836,38,122,85]]}>
    <path fill="none" d="M0 42H319M663 42H1000M10 448H279M721 448H999" stroke="#a01331" strokeWidth="14" />
    <path fill="#9d1934" d="M12 357L146 130H182L240 354H185L158 213L128 259L148 249L161 315L112 296L73 357Z" stroke="#edd698" strokeWidth="7" />
    <Legend y={92} width={468} size={72} ink="#fff" font="sans">ARIZONA</Legend>
    <Legend y={450} width={374} size={40} ink="#fff" font="sans">DIAMONDBACKS</Legend>
  </SeriesPlate>;
}
