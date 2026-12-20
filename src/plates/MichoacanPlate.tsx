"use client";

import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function MichoacanPlate(props: PlateProps) {
  return <MexicoPassenger {...props} jurisdiction="Michoacán" marker="T" ink="#322520" markerInk="#72243a" top={162} bottom={366}>
    <rect y="0" width="1000" height="109" fill="#95233b" />
    <circle cx="76" cy="59" r="33" fill="#faf6f9" />
    <Legend y={69} width={282} size={27} ink="#fff">Gobierno de Michoacán</Legend>
    <Legend y={131} width={233} size={22} ink="#72243a">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
    <Legend y={443} width={346} size={59} ink="#90253c">Michoacán</Legend>
    <Legend y={471} width={219} size={23} ink="#72243a">EL ALMA DE MÉXICO</Legend>
    <Seal x={76} y={433} ink="#998866" />
  </MexicoPassenger>;
}
