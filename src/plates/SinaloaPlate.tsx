"use client";

import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function SinaloaPlate(props: PlateProps) {
  return <MexicoPassenger {...props} jurisdiction="Sinaloa" field="#f2f2ec">
    <path d="M230 43L310 87V40Z" fill="#a33332" /><path d="M692 34L734 55L709 100L672 61Z" fill="#2c8064" />
    <Legend y={66} width={211} size={45} ink="#923225" x={426}>SINALOA</Legend>
    <Legend y={101} width={255} size={22} ink="#72243a">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
    <Legend y={447} width={236} size={54} ink="#72243a" x={339}>SINALOA</Legend>
    <Legend y={447} width={278} size={49} ink="#72243a" x={676}>MÉXICO</Legend>
    <Seal x={92} y={425} ink="#998866" />
  </MexicoPassenger>;
}
