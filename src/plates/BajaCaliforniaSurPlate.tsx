"use client";

import { useId } from "react";
import MexicoPassenger from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";
import type { PlateProps } from "../types.js";

export default function BajaCaliforniaSurPlate(props: PlateProps) {
  const id = useId();
  const stock = `${id}-stock`;
  const header = `${id}-header`;
  const footer = `${id}-footer`;

  return (
    <MexicoPassenger {...props} jurisdiction="Baja California Sur" marker="T" ink="#12182f" markerInk="#19243e"
      markerY={82} serialWeight={18} top={139} bottom={341}>
      <defs>
        <linearGradient id={stock} x1="0" x2="1" y1=".12" y2=".68">
          <stop stopColor="#f5fcfc" /><stop offset=".46" stopColor="#ebeefa" /><stop offset="1" stopColor="#f9ffff" />
        </linearGradient>
        <linearGradient id={header} x1="0" x2="1" y1="0" y2="0">
          <stop stopColor="#10a8a8" /><stop offset=".25" stopColor="#106568" />
          <stop offset=".5" stopColor="#092f39" /><stop offset=".8" stopColor="#1b7879" /><stop offset="1" stopColor="#7dcaca" />
        </linearGradient>
        <linearGradient id={footer} x1="0" x2="1" y1="0" y2="0">
          <stop stopColor="#08101c" /><stop offset=".53" stopColor="#091322" /><stop offset="1" stopColor="#103d4e" />
        </linearGradient>
      </defs>
      <rect width="1000" height="500" fill={`url(#${stock})`} />
      <rect width="1000" height="114" fill={`url(#${header})`} />
      <path d="M6 6H88V114H6Z" fill="#06abab" opacity=".58" />
      <path d="M141 0H256V114H141ZM741 0H854V114H741Z" fill="#043941" opacity=".6" />
      <path d="M256 0H741V114H256Z" fill="#071c29" />
      <path d="M93 34L101 36L108 34L118 37L124 44L134 44L136 54L143 61L144 72L150 81L147 90L158 96L160 103L168 112L163 119L153 113L151 106L143 103L140 95L129 91L130 82L125 74L124 65L117 61L114 54L102 49Z" fill="#f0f6f6" />
      <path d="M5 112H995V126H5Z" fill="#861840" />
      <path d="M6 112H994V115H6Z" fill="#cc6982" opacity=".77" />
      <path d="M5 124H995V128H5Z" fill="#e0b4cb" opacity=".68" />
      <path d="M0 468H1000V500H0Z" fill={`url(#${footer})`} />
      <path d="M0 468H1000V472H0Z" fill="#718e9e" opacity=".37" />
      <Legend x={498} y={64} width={433} size={37} weight={820} ink="#f5fafb">BAJA CALIFORNIA SUR</Legend>
      <Legend x={498} y={89} width={379} size={21} weight={820} ink="#e8f0f7">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
      <g transform="translate(78 429)" fill="#536384" opacity=".89">
        <circle r="32" fill="#e8eefb" stroke="#66789e" strokeWidth="3.5" />
        <circle r="27" fill="none" stroke="#667495" strokeWidth="4" strokeDasharray="4 3" />
        <path d="M-23 10Q-12 17 8 15L21 8L17 18Q0 26 -15 21ZM-20 5L-16 2L-19 -11L-7 -8L-3 -18L5 -16L9 -7L18 -2L16 3L8 3L15 9L3 13L-5 9L-13 12Z" />
        <path d="M-18 12Q0 19 15 12M-12 -7L-8 -1M4 -9L7 -5" fill="none" stroke="#c2cce2" strokeWidth="1.7" />
      </g>
      <g transform="translate(922 429)">
        <path d="M-30 -29H30V1Q29 22 16 29H-16Q-29 23 -30 2Z" fill="#112953" />
        <path d="M-24 -23H24V1Q23 18 11 23H-11Q-23 18 -24 1Z" fill="#e7be43" />
        <path d="M0 -23H24V1Q23 18 11 23H0Z" fill="#be4054" />
        <path d="M-17 4Q-18 -1 -12 -4L-10 -11Q-8 -16 -3 -13Q0 -19 4 -14Q10 -16 11 -10Q19 -7 15 -1Q20 5 16 8L6 13H-5Q-13 12 -17 4Z" fill="#fff3dd" />
        <path d="M-10 1L-4 8M-4 -7L0 7M4 -8L4 7M11 -4L8 7" stroke="#e8d9bb" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M-27 -24L-24 -17L-19 -24L-22 -28ZM27 -24L23 -17L19 -24L22 -28ZM-22 18L-19 13L-14 20L-18 24ZM22 18L18 13L14 20L17 24Z" fill="#eaf4f6" />
      </g>
    </MexicoPassenger>
  );
}
