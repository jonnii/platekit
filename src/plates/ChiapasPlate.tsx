"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

function WovenMark() {
  return <g fill="none" strokeWidth="9" strokeLinejoin="miter">
    <path stroke="#236958" d="M307 372L254 424L291 463 M321 380L292 409 M333 394L305 423 M419 372L473 424L435 463 M406 379L435 410 M393 392L421 422" />
    <path stroke="#a33049" strokeWidth="6" d="M336 443L317 429L338 409L358 430L339 446L326 432L337 421L347 431 M391 441L409 428L389 407L370 428L389 446L401 432L390 421L381 431 M331 446L362 477L397 444" />
    <path stroke="#277161" strokeWidth="5" d="M363 432L379 447L363 463L347 447Z M363 440L371 447L363 455L355 447Z" />
  </g>;
}

export default function ChiapasPlate(props: PlateProps) {
  const id = useId();
  const burgundy = "#a72449";
  return <MexicoPassenger {...props} jurisdiction="Chiapas" markerInk={burgundy} field="#dedfdd" ink="#202220" top={145} bottom={333}>
    <defs>
      <linearGradient id={`${id}-sheet`} x1="0" y1="1" x2=".66" y2="0">
        <stop stopColor="#c4c6c2" />
        <stop offset=".47" stopColor="#dadbd8" />
        <stop offset="1" stopColor="#efefea" />
      </linearGradient>
      <linearGradient id={`${id}-rim`} x2="0" y2="1">
        <stop stopColor="#f5f4ef" />
        <stop offset=".53" stopColor="#eaeae4" />
        <stop offset="1" stopColor="#acafaa" />
      </linearGradient>
    </defs>
    <rect width="1000" height="500" fill={`url(#${id}-sheet)`} />
    <Legend x={497} y={87} width={320} size={73} ink={burgundy} weight={800}>CHIAPAS</Legend>
    <Legend x={497} y={112} width={325} size={23} ink="#2d3331" weight={750}>TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
    <WovenMark />
    <Legend x={618} y={391} width={255} size={29} ink={burgundy} weight={800}>HUMANISMO QUE</Legend>
    <Legend x={618} y={423} width={260} size={37} ink={burgundy} weight={800}>TRANSFORMA</Legend>
    <path d="M490 440H604M630 440H747" fill="none" stroke="#638c80" strokeWidth="3.5" />
    <path d="M618 433L624 440L618 447L612 440Z" fill="none" stroke={burgundy} strokeWidth="3" />
    <Legend x={618} y={470} width={244} size={22} ink="#777873" weight={550}>GOBIERNO DE CHIAPAS</Legend>
    <Legend x={618} y={486} width={118} size={14} ink="#777873" weight={550}>2024–2030</Legend>
    <g transform="translate(26 78) scale(.83)"><Seal x={36} y={453} ink="#747875" /></g>
    <rect x="9" y="9" width="982" height="482" rx="26" fill="none" stroke={`url(#${id}-rim)`} strokeWidth="9" />
  </MexicoPassenger>;
}
