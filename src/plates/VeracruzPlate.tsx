"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

function Crest({ transform, monochrome = false }: { transform: string; monochrome?: boolean }) {
  const gold = monochrome ? "#9c576b" : "#dcab59";
  const red = monochrome ? "#a46a7b" : "#a93641";
  const green = monochrome ? "#ba8590" : "#487655";
  const blue = monochrome ? "#b16b7c" : "#466880";
  return <g transform={transform} strokeLinejoin="round">
    <path d="M0-47L9-37L21-39L23-31L36-25L33-13L37-5L32 8L30 23L19 36L0 44L-19 36L-30 23L-32 8L-37-5L-33-13L-36-25L-23-31L-21-39L-9-37Z" fill={red} />
    <path d="M0-41L8-31H17L18-26L30-22L27-11L32-5L27 18L19 29L0 39L-19 29L-27 18L-32-5L-27-11L-30-22L-18-26L-17-31H-8Z"
      fill="none" stroke={gold} strokeWidth="3" />
    <path d="M-19-21H19V13Q17 24 0 31Q-17 24-19 13Z" fill={green} stroke={gold} strokeWidth="3" />
    <path d="M-16 4H16V13Q15 23 0 28Q-15 22-16 13Z" fill={blue} />
    <path fill={gold} d="M-5-20H5V-13H12V-7H5V6H-5V-7H-12V-13H-5Z M-9 2H-5V8H5V2H9V15H-9Z" />
    <path d="M-25-18V2M25-18V2 M-25 11L-20 23M25 11L20 23M-11 32L0 36L11 32" fill="none" stroke={gold} strokeWidth="2" />
  </g>;
}

function WovenHeart() {
  return <g transform="translate(411 401)" strokeLinejoin="miter">
    <path fill="#a02e4c" d="M-45-6L-24-35L0-13L23-35L45-7L0 38Z" />
    <path fill="#b46d58" d="M-40-5L-26-22L0 0L26-22L39-5L0 29Z" />
    <path fill="#d5aa66" d="M-33-6L-24-15L0 6L24-15L33-6L0 23Z" />
    <path fill="#a43542" d="M-26-6L-18-9L0 8L18-9L26-6L0 15Z M-14 16L0 29L14 16L0 22Z" />
    <path fill="#dcb07b" d="M-24-28L-17-22L-22-17L-30-22Z M24-28L17-22L22-17L30-22Z" />
  </g>;
}

export default function VeracruzPlate(props: PlateProps) {
  const id = useId();
  const burgundy = "#9b2949";
  return <MexicoPassenger {...props} jurisdiction="Veracruz" field="#e4e4e0" ink="#242325"
    markerY={82} serialWeight={18} top={133} bottom={329}>
    <defs>
      <linearGradient id={`${id}-sheet`} x1="0" y1=".35" x2="1" y2=".76">
        <stop stopColor="#dedfda" />
        <stop offset=".57" stopColor="#d5d4d2" />
        <stop offset="1" stopColor="#edede9" />
      </linearGradient>
      <linearGradient id={`${id}-header`} x2="0" y2="1">
        <stop stopColor="#72213d" />
        <stop offset=".2" stopColor="#8e173d" />
        <stop offset=".74" stopColor="#8d1739" />
        <stop offset="1" stopColor="#77142e" />
      </linearGradient>
      <pattern id={`${id}-trim`} y="104" width="17" height="19" patternUnits="userSpaceOnUse">
        <path d="M0 0H17V19H0Z" fill="#a26c4d" />
        <path d="M0 0H14L7 13Z" fill="#29181a" />
        <path d="M0 14H17V19H0Z" fill="#ba9472" />
      </pattern>
    </defs>
    <rect width="1000" height="500" fill={`url(#${id}-sheet)`} />
    <rect width="1000" height="110" fill={`url(#${id}-header)`} />
    <rect y="104" width="1000" height="19" fill={`url(#${id}-trim)`} />
    <path d="M9 122V466Q9 489 37 489H963Q990 489 990 466V122" stroke="#f6f5ee" strokeWidth="6" fill="none" opacity=".65" />
    <Crest transform="translate(282 62) scale(.88)" />
    <Legend x={543} y={89} width={428} size={72} ink="#f5f0e8" weight={900}>VERACRUZ</Legend>
    <WovenHeart />
    <Legend x={546} y={395} width={129} size={20} ink={burgundy} weight={800}>POR AMOR A</Legend>
    <Legend x={548} y={420} width={164} size={28} ink={burgundy} weight={900}>VERACRUZ</Legend>
    <Legend x={500} y={467} width={349} size={22} ink="#272527" weight={800}>TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
    <g transform="translate(15 78) scale(.82)"><Seal x={87} y={428} ink="#a4556a" /></g>
    <Legend x={199} y={429} width={83} size={33} ink={burgundy} weight={800}>SICT</Legend>
    <Legend x={795} y={432} width={64} size={46} ink={burgundy} weight={850}>30</Legend>
    <Crest transform="translate(924 426) scale(1.03)" monochrome />
  </MexicoPassenger>;
}
