"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function TlaxcalaPlate(props: PlateProps) {
  const band = useId();
  return <MexicoPassenger {...props} jurisdiction="Tlaxcala" field="#e6e6df" ink="#242b28" top={129} bottom={345}>
    <defs><linearGradient id={band}><stop stopColor="#241782" /><stop offset="1" stopColor="#312a90" /></linearGradient></defs>
    <path d="M13 380H987V458Q985 486 959 486H40Q13 482 13 454Z" fill="#bf0950" />
    <path d="M68 480L246 360Q269 345 321 345H735Q761 348 778 368L802 384Z" fill={`url(#${band})`} />
    <rect x="14" y="21" width="972" height="465" rx="42" fill="none" stroke="#5650a3" strokeWidth="5" />
    <g transform="translate(325 64)" fill="none" strokeWidth="3.3">
      <path d="M0 -38L14 -25L13 -10L28 -14L41 0L28 14L13 10L14 25L0 39L-14 25L-13 10L-28 14L-42 0
        L-28 -14L-13 -10L-14 -25Z" stroke="#b39887" />
      <path d="M0 -21L11 -12L21 0L11 10L0 22L-10 10L-21 0L-10 -11Z" stroke="#c98e77" />
      <path d="M-27 -30L-34 -20M27 -30L34 -20M-32 31L-38 19M31 31L38 19" stroke="#94bcb2" />
    </g>
    <Legend x={506} y={76} width={230} size={45} ink="#303381">TLAXCALA</Legend>
    <Legend x={505} y={96} width={204} size={17} ink="#aa4670">UNA NUEVA HISTORIA</Legend>
    <g transform="translate(637 20)">
      <path d="M-4 0L31 4L65 0V62L56 74L32 86L8 74L-4 62Z" fill="#b0a87b" />
      <path d="M3 8H59V59L52 68L32 78L10 68L3 59Z" fill="#ad493c" />
      <path d="M10 14H19V62L10 56ZM48 14H54V59L48 63Z" fill="#79a45a" />
      <path d="M20 26L31 15L43 26V57L32 69L20 57Z" fill="#cf9e53" />
      <path d="M28 32H37V55H28Z" fill="#984438" />
    </g>
    <Legend y={440} width={341} size={56} ink="#fff6ee">TLAXCALA</Legend>
    <Legend y={470} width={369} size={24} ink="#ffe5e8">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
    <Legend y={417} width={63} size={49} ink="#fff5eb" x={815}>29</Legend>
    <Seal x={77} y={437} ink="#9b8dbf" />
    <path d="M899 398H943V431Q936 449 920 454Q905 449 899 431Z" fill="#4d4697" stroke="#d4abcf" strokeWidth="4.4" />
    <path d="M910 407L919 411L928 407L933 420L926 439L917 443L909 425Z" fill="none" stroke="#b3a7cf" strokeWidth="3" />
  </MexicoPassenger>;
}
