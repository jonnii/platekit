"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend, Stack } from "../internal/SeriesPlate.js";
import { Flag } from "../internal/Landscape.js";

export default function MarylandWarOf1812Plate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Maryland" field="#f7f7f5"
    serial={{ ink: "#092c6e", start: 164, end: 935, top: 147, bottom: 348, weight: 22, reserveGap: true, gap: [279,430], split: [1,4] }} wells={[[44,31,118,92],[836,34,122,89]]}>
    <rect x="37" y="396" width="925" height="56" fill="#0f2264" />
    <g transform="translate(75 96) skewY(19) scale(.113 .34)"><Flag /></g>
    <path fill="#bd111f" stroke="#142154" strokeWidth="6" d="M52 417V302L241 349V386L382 363L412 388L240 405L236 432H52Z" />
    <path d="M76 317V66" stroke="#213453" strokeWidth="8" />
    {[145,807].map(x => <g key={x} transform={`translate(${x} 177)`}>
      {Array.from({ length: 16 },(_,i) => <path key={i} transform={`rotate(${22.5*i})`} d="M10 0Q44 -17 80 7" fill="none" stroke="#d83443" strokeWidth="4" opacity=".7" />)}
    </g>)}
    <Stack code="BY" x={363} ink="#092c6e" />
    <Legend y={78} width={437} size={55} ink="#05357c" font="serif">MARYLAND</Legend>
    <Legend y={113} width={237} size={35} ink="#ba120e" font="serif">WAR OF 1812</Legend>
    <Legend y={440} width={446} size={29} ink="#fff" font="serif">WWW.STARSPANGLED200.ORG</Legend>
  </SeriesPlate>;
}
