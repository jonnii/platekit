"use client";

import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function QueretaroPlate(props: PlateProps) {
  return <MexicoPassenger {...props} jurisdiction="Querétaro" marker="T" ink="#142d42" markerInk="#53a4d4">
    <path d="M0 0H1000V48H362L220 128H0ZM0 456H685L728 379H1000V500H0Z" fill="#084679" />
    <path d="M263 99H882" stroke="#92a4ab" strokeWidth="41" strokeDasharray="5 18" />
    <Legend y={434} width={338} size={59} ink="#097bb0">QUERÉTARO</Legend>
    <Legend y={478} width={383} size={22} ink="#fff">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
    <Seal x={88} y={424} ink="#998866" />
  </MexicoPassenger>;
}
