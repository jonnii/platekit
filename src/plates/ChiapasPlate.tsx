"use client";

import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function ChiapasPlate(props: PlateProps) {
  return <MexicoPassenger {...props} jurisdiction="Chiapas">
    <Legend y={85} width={339} size={74} ink="#9b1737">CHIAPAS</Legend>
    <Legend y={117} width={298} size={22} ink="#153b63">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
    <path fill="none" stroke="#0a705d" strokeWidth="11" d="M258 402L306 450L351 405L397 451L444 403M280 385L307 411L350 372L397 414L420 389" />
    <path d="M349 396L376 422L349 451L322 422Z" fill="#bb2952" />
    <Legend y={402} width={289} size={32} ink="#9b1737" x={634}>HUMANISMO QUE</Legend>
    <Legend y={444} width={271} size={44} ink="#9b1737" x={631}>TRANSFORMA</Legend>
    <Seal x={65} y={444} ink="#998866" />
  </MexicoPassenger>;
}
