"use client";

import type { PlateProps } from "../types.js";
import MexicoPassenger, { Flower, Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function ColimaPlate(props: PlateProps) {
  return <MexicoPassenger {...props} jurisdiction="Colima" marker="T">
    <path d="M184 72H803M320 407H680" stroke="#bf8949" strokeWidth="6" />
    <path fill="#a47540" d="M263 70L300 33L289 67L330 89ZM678 89L708 67L699 32L737 71Z" />
    <rect x="311" y="428" width="379" height="36" rx="7" fill="#912152" />
    <Flower x={500} y={62} ink="#bd303d" />
    <Legend y={405} width={169} size={38} ink="#9b1737">COLIMA</Legend>
    <Legend y={452} width={336} size={22} ink="#fff">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
    <Seal x={80} y={433} ink="#998866" />
  </MexicoPassenger>;
}
