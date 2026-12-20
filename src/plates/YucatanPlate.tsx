"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function YucatanPlate(props: PlateProps) {
  const sheet = useId();
  return <MexicoPassenger {...props} jurisdiction="Yucatán" marker="T" top={128} bottom={341} ink="#242423" field="#eef0ed">
    <defs><linearGradient id={sheet} x2="0" y2="1">
      <stop stopColor="#e3e3df" /><stop offset=".19" stopColor="#f0f0ee" /><stop offset=".86" stopColor="#e5e6e3" />
      <stop offset="1" stopColor="#c7cac1" />
    </linearGradient></defs>
    <rect width="1000" height="500" fill={`url(#${sheet})`} />
    <path d="M245 2H755V74Q755 121 697 124H301Q245 124 245 74Z" fill="#a10f13" />
    <path d="M135 490V473Q135 444 169 443H830Q866 443 866 474V490Z" fill="#a08239" />
    <path d="M139 486H860" stroke="#bf9a47" strokeWidth="4" />
    <rect x="263" y="428" width="478" height="32" rx="15" fill="#9f1823" />
    <g transform="translate(381 65)" fill="none" strokeWidth="5.5">
      <path d="M0 -30L10 -24V-16L0 -20L-11 -16V-25Z M-30 0L-24 -10H-16L-20 0L-16 10H-24Z
        M0 30L-10 24V16L0 20L10 16V24ZM30 0L24 10H16L20 0L16 -10H24Z" stroke="#e2c288" />
      <path d="M-11 -11L0 -14L11 -11L14 0L11 11L0 14L-11 11L-14 0Z" stroke="#ede0b2" />
      <path d="M-20 -20L-27 -26M20 -20L27 -26M20 20L27 26M-20 20L-27 26" stroke="#bb954d" />
    </g>
    <Legend x={530} y={79} width={201} size={43} ink="#f7e8d0" font="serif">YUCATÁN</Legend>
    <path d="M438 96H633" stroke="#d5af80" strokeWidth="3.2" strokeDasharray="5 3 3 3" />
    <Legend y={451} width={294} size={22} ink="#f6e6d6">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
    <Seal x={78} y={442} ink="#868c82" />
    <g transform="translate(901 411)">
      <path d="M0 0H49V44L25 65L1 44Z" fill="#e1e2d9" stroke="#88918a" strokeWidth="3.5" />
      <path d="M6 6H43L42 41L25 55L7 41Z" fill="#383f39" />
      <path d="M25 13C16 18 23 24 17 29Q20 35 26 35L27 43L36 34L32 26L34 19Z" fill="#c2c8b7" />
    </g>
  </MexicoPassenger>;
}
