"use client";

import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function MexicoCityPlate(props: PlateProps) {
  return <MexicoPassenger {...props} jurisdiction="Mexico City" markerInk="#882939" bottom={348} city>
    <path fill="#e5c453" d="M0 0H120L105 500H0Z" opacity=".5" />
    {Array.from({ length: 16 }, (_,i) => <g key={i} transform={`translate(${i%2?42:93} ${23+31*i}) rotate(${i*25})`}>
      <ellipse rx="32" ry="10" fill={["#dd6541","#d43883","#88b857"][i%3]} /><ellipse rx="10" ry="31" fill="#85b647" /><circle r="7" fill="#fff" />
    </g>)}
    <Legend y={82} width={254} size={36} ink="#72243a">CIUDAD DE MÉXICO</Legend>
    <Legend y={433} width={489} size={42} ink="#72243a">09 CIUDAD DE MÉXICO</Legend>
    <Legend y={470} width={467} size={22} ink="#72243a">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
    <Seal x={69} y={435} ink="#998866" />
    <Seal x={925} y={437} ink="#998866" />
  </MexicoPassenger>;
}
