"use client";

import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function BajaCaliforniaSurPlate(props: PlateProps) {
  return <MexicoPassenger {...props} jurisdiction="Baja California Sur" marker="T" ink="#172043" markerInk="#fff" top={145} bottom={339}>
    <rect y="0" width="1000" height="124" fill="#111f33" />
    <path fill="#008e8f" d="M0 0H256L330 123H0ZM699 0H1000V123H806Z" />
    <path d="M142 0L177 29L169 48L223 99L208 121L145 84L120 39Z" fill="white" />
    <path stroke="#193a69" strokeWidth="6" d="M22 124H978" />
    <Legend y={62} width={431} size={43} ink="#fff">BAJA CALIFORNIA SUR</Legend>
    <Legend y={99} width={407} size={22} ink="#fff">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
    <Seal x={65} y={429} ink="#998866" />
  </MexicoPassenger>;
}
