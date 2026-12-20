"use client";

import type { PlateProps } from "../types.js";
import MexicoPassenger, { Flower, Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function GuerreroPlate(props: PlateProps) {
  return <MexicoPassenger {...props} jurisdiction="Guerrero" ink="#fffbeb" markerInk="#72243a" top={159} bottom={353}>
    <rect y="118" width="1000" height="267" fill="#950f30" />
    <path d="M7 134H993M7 370H993" stroke="#ddb05f" strokeWidth="10" strokeDasharray="9 10" />
    <rect x="312" y="427" width="401" height="35" rx="8" fill="#8a1842" />
    <Flower x={400} y={64} ink="#c49531" />
    <Legend y={77} width={232} size={44} ink="#72243a" x={578}>GUERRERO</Legend>
    <Legend y={453} width={360} size={22} ink="#fff">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
    <Seal x={74} y={439} ink="#998866" />
  </MexicoPassenger>;
}
