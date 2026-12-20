"use client";

import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function NuevoLeonPlate(props: PlateProps) {
  return <MexicoPassenger {...props} jurisdiction="Nuevo León" markerInk="#c29931">
    <path fill="#b59128" d="M452 24H547V93L500 120L452 93Z" />
    <path fill="none" stroke="white" strokeWidth="7" d="M482 48Q531 33 512 70L497 89L481 76L498 55" />
    <Legend y={432} width={398} size={55} ink="#153b63">NUEVO LEÓN</Legend>
    <Legend y={467} width={381} size={22} ink="#153b63">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
    <Seal x={80} y={432} ink="#998866" />
  </MexicoPassenger>;
}
