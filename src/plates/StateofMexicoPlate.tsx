"use client";

import type { PlateProps } from "../types.js";
import MexicoPassenger, { Flower } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function StateofMexicoPlate(props: PlateProps) {
  return <MexicoPassenger {...props} jurisdiction="State of Mexico">
    <rect y="357" width="1000" height="148" fill="#c21a2b" />
    {Array.from({length: 17},(_,i)=><path key={i} transform={`translate(${28+i*58} 394)`} d="M-23 0L0 -21L23 0L0 21Z" stroke="#ffa84c" strokeWidth="5" fill="none" />)}
    <Flower x={352} y={62} ink="#bd303d" />
    <Legend y={53} width={188} size={33} ink="#72243a" x={532}>ESTADO DE</Legend>
    <Legend y={96} width={214} size={51} ink="#9b1737" x={532}>MÉXICO</Legend>
    <Legend y={125} width={226} size={25} ink="#72243a" x={531}>¡El poder de servir!</Legend>
    <Legend y={464} width={458} size={22} ink="#fff">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
  </MexicoPassenger>;
}
