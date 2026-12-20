"use client";

import type { PlateProps } from "../types.js";
import MexicoPassenger, { Flower, Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function HidalgoPlate(props: PlateProps) {
  return <MexicoPassenger {...props} jurisdiction="Hidalgo" marker="T">
    <rect y="371" width="1000" height="144" fill="#74142f" />
    <path d="M30 400H980" stroke="#c6575e" strokeWidth="21" strokeDasharray="6 13" opacity=".45" />
    <Flower x={472} y={60} ink="#bd303d" />
    <Legend y={77} width={205} size={43} ink="#941c42" x={636}>HIDALGO</Legend>
    <Legend y={437} width={376} size={60} ink="#e8bc8b">HIDALGO</Legend>
    <Legend y={473} width={380} size={22} ink="#fff">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
    <Seal x={68} y={436} ink="#c67c65" />
  </MexicoPassenger>;
}
