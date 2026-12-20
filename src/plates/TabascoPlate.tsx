"use client";

import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function TabascoPlate(props: PlateProps) {
  return <MexicoPassenger {...props} jurisdiction="Tabasco" marker="T" ink="#8c1040" markerInk="#22647d" top={132} bottom={329}>
    <rect y="372" width="1000" height="139" fill="#a51b54" />
    <path d="M18 419H976" stroke="#db467d" strokeWidth="62" strokeDasharray="22 8 7 6 14 12" />
    <rect x="275" y="413" width="450" height="44" rx="16" fill="#781135" />
    <Legend y={96} width={417} size={75} ink="#9b144e">TABASCO</Legend>
    <Legend y={372} width={342} size={26} ink="#72243a">GOBIERNO DEL PUEBLO</Legend>
    <Legend y={442} width={380} size={22} ink="#fff">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
    <Seal x={77} y={425} ink="#c0b4b6" />
  </MexicoPassenger>;
}
