"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function TabascoPlate(props: PlateProps) {
  const band = useId();
  const tiles = useId();
  return <MexicoPassenger {...props} jurisdiction="Tabasco" marker="T" ink="#951044" markerInk="#8b204a"
    top={128} bottom={340} field="#e5edf2">
    <defs>
      <linearGradient id={band}>
        <stop stopColor="#9e1046" /><stop offset=".63" stopColor="#bd0049" /><stop offset="1" stopColor="#d7226e" />
      </linearGradient>
      <pattern id={tiles} width="71" height="72" patternUnits="userSpaceOnUse">
        <path d="M3 4Q8 -1 29 1L34 10L32 31L25 35L6 31L3 23ZM40 3L65 2L70 9L67 28L57 33L39 31L37 22Z
          M5 39L19 35L35 40L36 62L29 70L5 70L1 58ZM42 39L61 35L70 42L69 67L47 70L38 64L38 56Z"
          fill="none" stroke="#720f3b" strokeWidth="3.6" opacity=".59" />
      </pattern>
    </defs>
    <rect y="390" width="1000" height="110" fill={`url(#${band})`} />
    <rect y="390" width="1000" height="110" fill={`url(#${tiles})`} />
    <path fill="#acbfca" d="M122 77L134 73L140 63L156 64L170 73L176 82L170 91L161 90L157 102
      L147 96L143 83L132 90L124 86ZM180 87L193 88L201 96L201 110L191 108L187 98L181 97Z" opacity=".72" />
    <g transform="translate(780 76)" stroke="#8c6673" fill="none">
      <rect x="2" y="2" width="40" height="42" rx="9" strokeWidth="4" />
      <path d="M13 11L25 9L34 20L32 31L21 36L11 28L10 20L19 16L27 21L26 28L20 27" strokeWidth="4" />
    </g>
    <Legend y={92} width={395} size={81} ink="#940944" weight={900}>TABASCO</Legend>
    <Legend y={383} width={328} size={29} ink="#53646d">GOBIERNO DEL PUEBLO</Legend>
    <rect x="316" y="416" width="366" height="38" rx="17" fill="#ebeff1" />
    <Legend y={442} width={318} size={21} ink="#852048">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
    <circle cx="89" cy="427" r="38" fill="#d9e1e5" />
    <Seal x={89} y={427} ink="#4e6a87" />
    <path fill="#f0d896" d="M883 404L902 399L906 391H918L920 399L938 404V456Q932 469 913 469
      Q889 467 884 456Z" />
    <path d="M894 415H928M911 409V456M894 436H929M897 418L904 429M921 440L926 455" fill="none" stroke="#f9ebcd" strokeWidth="4" />
  </MexicoPassenger>;
}
