"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function WashingtonWashingtonStatePlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Washington" field="#9f1035"
    serial={{ ink: "#fff", start: 408, end: 951, top: 182, bottom: 395, weight: 22 }} wells={[[694,56,117,83],[811,56,117,83]]}>
    <path fill="#fff" d="M34 287Q86 182 169 185L139 222L204 192L171 244L232 276L218 307L142 296L176 351L130 342L101 389L91 323L46 366L67 299Z" />
    <path fill="none" d="M101 310Q86 227 166 225M79 291L110 270L138 297" stroke="#a0183c" strokeWidth="8" />
    <Legend y={224} width={70} size={62} ink="#fff" x={290}>W</Legend>
    <Legend y={297} width={70} size={62} ink="#fff" x={290}>S</Legend>
    <Legend y={370} width={70} size={62} ink="#fff" x={290}>U</Legend>
    <Legend y={134} width={546} size={77} ink="#fff" x={346}>WASHINGTON</Legend>
    <Legend y={463} width={599} size={39} ink="#fff" font="sans">WASHINGTON STATE UNIVERSITY</Legend>
  </SeriesPlate>;
}
