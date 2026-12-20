"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function GuerreroPlate(props: PlateProps) {
  const cloth = useId();
  const weave = useId();
  const trim = useId();
  return <MexicoPassenger {...props} jurisdiction="Guerrero" field="#e7e9e9"
    ink="#fff9f0" markerInk="#382d39" top={133} bottom={345}>
    <defs>
      <linearGradient id={cloth} x2=".4" y2="1">
        <stop stopColor="#a81b40" /><stop offset=".48" stopColor="#a00f37" /><stop offset="1" stopColor="#85122f" />
      </linearGradient>
      <pattern id={weave} width="12" height="10" patternUnits="userSpaceOnUse">
        <path d="M0 5L6 0L12 5L6 10Z" stroke="#ce4667" strokeWidth="1.3" fill="none" opacity=".38" />
      </pattern>
      <pattern id={trim} width="21" height="16" patternUnits="userSpaceOnUse">
        <path d="M0 0H21V16H0Z" fill="#93303a" />
        <path d="M4 2H16V14H4Z" fill="#d98b5c" /><path d="M6 4L14 12M14 4L6 12" stroke="#efbd80" strokeWidth="2" />
      </pattern>
    </defs>
    <rect x="11" y="108" width="977" height="269" fill={`url(#${cloth})`} />
    <rect x="11" y="108" width="977" height="269" fill={`url(#${weave})`} />
    <path d="M12 108H987V126H12ZM12 359H987V377H12Z" fill={`url(#${trim})`} />
    <path d="M11 108H987V377H11Z" fill="none" stroke="#90373b" strokeWidth="3.5" />
    <g transform="translate(397 60)" stroke="#ceb669" strokeWidth="4.2" fill="none" strokeLinecap="round">
      <path d="M-2 33V-24M-2 10L-23 -2L-27 -16M-3 -1L-11 -16L-24 -26
        M-1 11L20 -2L26 -16M0 -1L11 -17L24 -27M0 14L-17 19L-30 13M0 14L17 19L30 13
        M-1 23L-10 32M-1 23L8 32M-31 -24L-40 -34L-36 -36L-25 -34M31 -24L40 -34L35 -36L26 -34" />
    </g>
    <Legend x={307} y={76} width={35} size={37} ink="#943650">12</Legend>
    <Legend x={538} y={39} width={137} size={17} ink="#494144">TRANSFORMANDO</Legend>
    <Legend x={539} y={66} width={175} size={35} ink="#27232a">GUERRERO</Legend>
    <Legend x={539} y={87} width={161} size={16} ink="#a65861">GOBIERNO DEL ESTADO</Legend>
    <rect x="280" y="424" width="438" height="37" rx="9" fill="#9e1f41" />
    <Legend y={455} width={389} size={25} ink="#fff1ed">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
    <Seal x={84} y={439} ink="#88998c" />
    <g transform="translate(879 390)" fill="none" stroke="#d4bb70" strokeWidth="4.2">
      <path d="M0 31L29 24L58 31L53 68L29 94L6 68ZM29 0L49 17L29 23L9 17ZM11 41L29 37L46 41V60
        L29 79L14 61Z" /><path d="M20 49L32 46L39 54L29 60L19 57Z" />
    </g>
  </MexicoPassenger>;
}
