"use client";

import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function PueblaPlate(props: PlateProps) {
  return <MexicoPassenger {...props} jurisdiction="Puebla" top={127} bottom={332}>
    <rect y="375" width="1000" height="128" fill="#871537" />
    <path fill="#e0dfe7" d="M0 0H1000V109L778 90L693 104L307 93L0 112Z" />
    <path d="M359 9V96M641 8V99" stroke="#807c82" strokeWidth="21" strokeDasharray="5 5" />
    <Legend y={65} width={207} size={54} ink="#72243a">PUEBLA</Legend>
    <Legend y={93} width={211} size={25} ink="#153b63">Gobierno del Estado</Legend>
    <Legend y={437} width={479} size={59} ink="#fff" font="script">Pensar en Grande</Legend>
    <Legend y={470} width={341} size={22} ink="#fff">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
    <Seal x={82} y={437} ink="#b57480" />
  </MexicoPassenger>;
}
