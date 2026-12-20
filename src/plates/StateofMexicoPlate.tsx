"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function StateofMexicoPlate(props: PlateProps) {
  const band = useId();
  const leaves = useId();
  return <MexicoPassenger {...props} jurisdiction="State of Mexico" field="#f4f4f7" ink="#331721" top={127} bottom={338}>
    <defs>
      <linearGradient id={band}>
        <stop stopColor="#c51923" /><stop offset=".49" stopColor="#e1192a" /><stop offset="1" stopColor="#f13255" />
      </linearGradient>
      <path id={leaves} d="M-28 -1Q-20 -21 -12 -24Q-10 -11 -18 -1Q-9 9 -13 22Q-25 17 -28 -1
        M-9 0Q-6 -16 3 -22Q6 -12 -2 -3Q8 -5 12 0Q5 6 -2 4Q7 15 3 23Q-6 16 -9 0Z" />
    </defs>
    <rect y="346" width="1000" height="149" fill={`url(#${band})`} />
    <path d="M15 18Q15 9 40 9H958Q975 9 983 20M11 41V343" fill="none" stroke="#c4bac1" strokeWidth="4" />
    <path d="M11 371V460Q11 487 43 488H953Q985 488 985 463V362" fill="none" stroke="#f96062" strokeOpacity=".71" strokeWidth="5" />
    <g fill="#eba153" opacity=".87">
      {[188, 295, 400, 599, 704, 809].map(x => <g key={x} transform={`translate(${x + 6} 391)`}>
        <use href={`#${leaves}`} transform="translate(-20 0)" />
        <use href={`#${leaves}`} transform="translate(20 0) scale(-1 1)" />
      </g>)}
    </g>
    <path fill="#fff5e5" d="M501 350Q517 365 511 377Q528 373 542 391Q528 405 512 400Q515 415 500 429
      Q485 415 491 400Q475 408 459 392Q474 377 491 378Q486 363 501 350Z" />
    <circle cx="501" cy="390" r="9" fill="#e6ad6d" />
    <path d="M148 396H153M251 397H256M354 397H359M625 397H630M733 396H739M839 396H845"
      stroke="#ffe0a3" strokeWidth="7" strokeLinecap="round" />
    <g transform="translate(416 56)">
      <path fill="#ba2948" d="M-30 -37L-6 -25L17 -40L14 -24L34 -24L25 -5L15 4L-3 13L-7 37L-31 20L-24 2L-40 -9L-29 -11Z" />
      <path fill="#e16d64" d="M-20 -23L-8 -16L-9 -6L-22 -4ZM13 -17L27 -16L19 -6L11 -3ZM-23 2L-9 2
        L-10 15L-20 23L-28 16Z" />
      <path fill="#edac78" d="M-47 -26L-34 -23L-26 -13L-32 -1L-43 -5L-37 -15Z" />
    </g>
    <Legend y={52} width={122} size={25} ink="#36222b" x={539}>ESTADO DE</Legend>
    <Legend y={90} width={176} size={49} ink="#bd2447" x={523}>MÉXICO</Legend>
    <Legend y={112} width={177} size={22} ink="#3b2631" x={510}>¡El poder de servir!</Legend>
    <Legend y={467} width={432} size={27} ink="#fce5de">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
    <Seal x={80} y={397} ink="#f07b82" />
    <g fill="none" stroke="#ffe0db" strokeWidth="4">
      <path d="M885 376L908 362L933 376L928 381L923 417H892L889 381Z M897 385H919V405H897Z" />
      <path d="M884 427H932M889 438H926M891 449H924" opacity=".58" />
    </g>
  </MexicoPassenger>;
}
