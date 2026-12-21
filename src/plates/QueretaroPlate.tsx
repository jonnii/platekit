"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function QueretaroPlate(props: PlateProps) {
  const id = useId();
  const stock = `${id}-stock`, blue = `${id}-blue`, dots = `${id}-dots`;
  return (
    <MexicoPassenger {...props} jurisdiction="Querétaro" marker="T" ink="#112739" markerInk="#5cadaf" markerY={96} top={126} bottom={341} serialWeight={18}>
      <defs>
        <linearGradient id={stock} x1="0" x2="1" y1=".2" y2=".8">
          <stop stopColor="#d5e2e5" /><stop offset=".49" stopColor="#e9eceb" /><stop offset="1" stopColor="#eff0eb" />
        </linearGradient>
        <linearGradient id={blue} x1="0" y1="0" x2="1" y2="0">
          <stop stopColor="#123667" /><stop offset=".72" stopColor="#184782" /><stop offset="1" stopColor="#2c5a8a" />
        </linearGradient>
        <pattern id={dots} width="27" height="23" patternUnits="userSpaceOnUse">
          <circle cx="13" cy="11" r="4.6" fill="#536b79" opacity=".72" />
        </pattern>
      </defs>
      <rect width="1000" height="500" fill={`url(#${stock})`} />
      <path d="M0 0H1000V52H311L221 124H0Z" fill={`url(#${blue})`} />
      <path d="M400 5H1000V47H311L335 29H777Z" fill="#328db5" opacity=".85" />
      <path d="M311 52H836V124H221Z M9 376H223V424H9Z" fill={`url(#${dots})`} />
      <path d="M0 498L126 449H641L692 379H1000V500Z" fill={`url(#${blue})`} />
      <path d="M0 491L122 444H642L694 374H1000V380H693L642 450H126L0 498Z" fill="#a4afbd" opacity=".8" />
      <Legend x={439} y={439} width={381} size={84} weight={890} ink="#177fae" font="condensed">QUERÉTARO</Legend>
      <Legend x={447} y={478} width={403} size={17} weight={830} ink="#f1f2eb">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
      <g transform="translate(64 447) scale(.69)"><Seal x={0} y={0} ink="#566977" /></g>
      <g transform="translate(938 435)" fill="none" stroke="#8cabbf" strokeWidth="2.5">
        <path d="M-21 -22Q0 -28 21 -22L20 9Q14 25 0 31Q-14 25 -20 9ZM-14 -16H14V7L0 23L-14 7Z" />
        <path d="M-11 11L0 -8L11 10M-7 4H7M0 -28V-36M-17 20L-23 25L-15 30M17 20L23 25L15 30" />
      </g>
    </MexicoPassenger>
  );
}
