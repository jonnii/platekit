"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

function Arms({ x, y, scale = 1 }: { x: number; y: number; scale?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M-27 -24L-22 -30L0 -19L21 -30L29 -22L26 7L19 21L0 29L-18 22L-25 9Z" fill="#776343" />
      <path d="M-20 -16L0 -12L20 -17L18 10L0 21L-17 11Z" fill="#ead9ad" />
      <path d="M-17 -15L0 -10L18 -15V-2L0 7L-17 -2Z" fill="#637c91" />
      <path d="M-16 1L-7 -6L-2 0L7 -7L18 1L15 11L0 19L-13 12Z" fill="#597357" />
      <path d="M-6 12L0 5L6 12L0 15ZM-21 -24L-12 -17L-18 -17ZM22 -24L14 -16H20Z" fill="#bd542e" />
      <path d="M-14 28L0 32L14 28" stroke="#d5a558" fill="none" strokeWidth="3" />
    </g>
  );
}

export default function HidalgoPlate(props: PlateProps) {
  const id = useId();
  const stock = `${id}-stock`, band = `${id}-band`;
  return (
    <MexicoPassenger {...props} jurisdiction="Hidalgo" marker="T" markerInk="#a54630" markerY={92} ink="#17151c" top={137} bottom={341} serialWeight={19}>
      <defs>
        <linearGradient id={stock} x1="0" x2=".72" y1="0" y2="1">
          <stop stopColor="#e2e1e2" /><stop offset=".46" stopColor="#dedee1" /><stop offset="1" stopColor="#f2eee9" />
        </linearGradient>
        <linearGradient id={band} x2="0" y2="1">
          <stop stopColor="#962a3c" /><stop offset=".18" stopColor="#87162e" /><stop offset="1" stopColor="#651323" />
        </linearGradient>
      </defs>
      <rect width="1000" height="500" fill={`url(#${stock})`} />
      <rect x="0" y="380" width="1000" height="120" fill={`url(#${band})`} />
      <path d="M0 374H1000V385H0Z" fill="#c9764e" />
      <path d="M0 383H1000" stroke="#df986d" strokeWidth="3.5" />
      <path d="M0 465L40 440L73 473L116 461L150 491L182 469L235 493M776 492L825 470L850 480L884 456L916 475L954 447L1000 473"
        fill="none" stroke="#923248" strokeWidth="4" opacity=".66" />
      <g transform="translate(330 71)" fill="#282825" aria-label="Owl emblem">
        <path d="M-41 -34L-18 -23L0 -27L18 -23L41 -35L36 -9L40 12L27 36L0 45L-27 36L-40 11L-35 -10Z" />
        <path d="M-30 -18L-4 -4L-13 11L-25 7L-32 -5ZM31 -18L6 -4L14 11L26 6L33 -5ZM-8 15L0 8L8 15L0 27Z" fill="#bcb8ad" />
        <circle cx="-19" cy="-1" r="5.5" /><circle cx="19" cy="-1" r="5.5" />
        <path d="M-27 24L-15 27L-20 31ZM27 24L15 27L20 31Z" fill="#9f9787" />
      </g>
      <path d="M409 40L418 58L436 47L432 66L448 74L429 80L436 99L418 88L410 103L401 86L382 96L389 79L375 69L397 64L392 46L402 55Z" fill="#9d2637" />
      <Legend x={542} y={76} width={175} size={36} font="serif" ink="#872035">HIDALGO</Legend>
      <Legend x={543} y={91} width={170} size={12} weight={850} ink="#9f5a49">PRIMERO EL PUEBLO</Legend>
      <path d="M656 41V101" stroke="#a96d62" strokeWidth="2.5" />
      <Arms x={709} y={70} scale={.95} />
      <Legend y={449} width={388} size={68} weight={860} ink="#c99962">HIDALGO</Legend>
      <Legend y={476} width={334} size={18} ink="#e8cebe">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
      <Seal x={79} y={448} ink="#cc9c9f" />
      <Arms x={914} y={440} scale={1.07} />
    </MexicoPassenger>
  );
}
