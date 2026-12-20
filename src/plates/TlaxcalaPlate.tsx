"use client";

import type { PlateProps } from "../types.js";
import MexicoPassenger, { Flower } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function TlaxcalaPlate(props: PlateProps) {
  return <MexicoPassenger {...props} jurisdiction="Tlaxcala" marker="T">
    <path fill="#bd0854" d="M0 364H1000V500H0Z" />
    <path fill="#2b2566" d="M272 355H729L864 495H107Z" />
    <Flower x={352} y={59} ink="#db9c62" />
    <Legend y={73} width={248} size={42} ink="#37508d">TLAXCALA</Legend>
    <Legend y={105} width={224} size={23} ink="#9b1737">UNA NUEVA HISTORIA</Legend>
    <Legend y={435} width={320} size={55} ink="#fff">TLAXCALA</Legend>
    <Legend y={470} width={338} size={22} ink="#fff">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
    <Legend y={428} width={59} size={49} ink="#fff" x={846}>29</Legend>
  </MexicoPassenger>;
}
