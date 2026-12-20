"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function VirginiaProtectSeaLifePlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Virginia" field={["#f3fcfd", "#c4e9f7", "#78cce2"]}
    serial={{ ink: "#152a54", start: 301, end: 883, top: 159, bottom: 343, weight: 21 }} wells={[[53,65,98,30],[842,65,98,30]]}>
    <g transform="translate(129 251) rotate(-18)">
      <path fill="#b58247" d="M-45 -38Q-142 -137 -93 14L-41 1M48 -36Q124 -111 95 22L55 9M-42 58L-58 98L-17 80M45 56L57 94L21 81" />
      <circle cx="0" cy="-90" r="27" fill="#ad763c" />
      <ellipse rx="62" ry="82" fill="#a66937" stroke="#e8c68f" strokeWidth="7" /><path fill="none" d="M0 -81V81M-58 16L0 45L58 16M-49 -47L0 -12L52 -44" stroke="#e5ca94" strokeWidth="5" />
    </g>
    <Legend y={112} width={475} size={94} ink="#153b83" font="serif">VIRGINIA</Legend>
    <Legend y={456} width={434} size={47} ink="#153b83" font="sans">PROTECT SEA LIFE</Legend>
  </SeriesPlate>;
}
