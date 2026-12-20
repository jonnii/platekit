"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function MichoacanPlate(props: PlateProps) {
  const header = useId();
  return <MexicoPassenger {...props} jurisdiction="Michoacán" marker="T" field="#faf9f7" ink="#392c27"
    markerInk="transparent" top={165} bottom={375}>
    <defs><linearGradient id={header} x2="0" y2="1">
      <stop stopColor="#761d31" /><stop offset=".11" stopColor="#7f2037" />
      <stop offset=".18" stopColor="#9b233d" /><stop offset="1" stopColor="#98243d" />
    </linearGradient></defs>
    <rect width="1000" height="153" fill={`url(#${header})`} />
    <circle cx="97" cy="82" r="38" fill="#f0eeea" />
    <Legend x={97} y={109} width={35} size={69} ink="#634040">T</Legend>
    <g transform="translate(399 42)" fill="none" stroke="#c26373" strokeWidth="3.2">
      <path d="M-3 3L26 -8L55 4V61Q51 72 26 83L0 68ZM5 14H48V61L26 74L6 63Z
        M9 27L25 16L39 27M12 30V51H39V30M20 49V36H31V49M17 59L26 54L36 62" />
      <path d="M4 11L-2 21L2 60M48 14L55 25L52 64" stroke="#b75c6c" />
    </g>
    <Legend y={65} x={509} width={86} size={18} ink="#fce1e4">Gobierno</Legend>
    <Legend y={86} x={530} width={124} size={18} ink="#ffe6e9">de Michoacán</Legend>
    <path d="M469 98H575" stroke="#e4b6bc" strokeWidth="2.4" strokeDasharray="4 2" />
    <g data-lettering="MÉXICO" data-face="drawn" fill="none" stroke="#ecd4d4" strokeWidth="2.7" strokeLinejoin="round">
      <path d="M861 138V126L865 133L869 126V138M880 126H873V138H880M873 132H878M875 123L878 121
        M883 126L891 138M891 126L883 138M895 126V138M907 128Q900 123 900 132Q900 140 907 136
        M919 132Q919 126 915 126Q911 126 911 132Q911 138 915 138Q919 138 919 132Z" />
    </g>
    <rect x="354" y="143" width="278" height="28" rx="12" fill="#eeede9" />
    <Legend x={493} y={163} width={247} size={18} ink="#8b3649">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
    <Legend y={453} width={318} size={71} ink="#92354b">Michoacán</Legend>
    <Legend y={476} width={169} size={19} ink="#777573">EL ALMA DE MÉXICO</Legend>
    <Seal x={102} y={433} ink="#a6a9a2" />
    <g transform="translate(881 394)" fill="none" stroke="#989e97" strokeWidth="3.2">
      <path d="M0 6L9 11L14 1L21 11L29 0L34 11L43 6L39 40L28 56L15 56L4 40ZM8 18L22 15L36 18L33 38
        L22 49L11 38ZM6 56L22 51L39 56L43 65L34 75L22 79L8 75L0 66Z" />
      <path d="M16 22L28 24L30 31L22 42L15 34Z" />
    </g>
  </MexicoPassenger>;
}
