"use client";

import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function BajaCaliforniaPlate(props: PlateProps) {
  return <MexicoPassenger {...props} jurisdiction="Baja California" ink="#3a1613" markerInk="#fff">
    <rect y="0" width="1000" height="116" fill="#af142d" />
    <rect y="383" width="1000" height="122" fill="#ae1022" />
    <path d="M536 12H560V100H536ZM884 17H965V98H884Z" fill="#e7c0a8" />
    <path d="M36 429H218M785 448H957" stroke="#dea252" strokeWidth="9" />
    <Seal x={366} y={54} ink="#efd8c9" />
    <Legend y={60} width={106} size={42} ink="#fff" font="serif" x={456}>BAJA</Legend>
    <Legend y={86} width={141} size={26} ink="#fff" font="serif" x={457}>CALIFORNIA</Legend>
    <Legend y={83} width={140} size={29} ink="#fff" x={668}>Gobierno</Legend>
    <Legend y={435} width={500} size={43} ink="#fff">02 Baja California México</Legend>
    <Legend y={469} width={380} size={22} ink="#fff">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
  </MexicoPassenger>;
}
