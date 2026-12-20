"use client";

import type { PlateProps } from "../types.js";
import MexicoPassenger, { Flower, Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function YucatanPlate(props: PlateProps) {
  return <MexicoPassenger {...props} jurisdiction="Yucatán" top={138} bottom={334}>
    <rect x="245" y="-15" width="510" height="139" rx="45" fill="#9a0f09" />
    <rect x="142" y="440" width="716" height="70" rx="26" fill="#917525" />
    <rect x="331" y="418" width="339" height="35" rx="11" fill="#ac2926" /><Flower x={370} y={68} ink="#f3b276" />
    <Legend y={78} width={247} size={46} ink="#fff" x={546}>YUCATÁN</Legend>
    <Legend y={443} width={294} size={22} ink="#fff">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
    <Seal x={903} y={423} ink="#998866" />
  </MexicoPassenger>;
}
