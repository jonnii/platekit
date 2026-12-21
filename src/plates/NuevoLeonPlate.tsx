"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function NuevoLeonPlate(props: PlateProps) {
  const id = useId();
  const pearl = `${id}-pearl`, ochre = `${id}-ochre`;
  return (
    <MexicoPassenger {...props} jurisdiction="Nuevo León" markerInk="#aa8c20" markerY={87} ink="#202829" top={137} bottom={337} serialWeight={18}>
      <defs>
        <linearGradient id={pearl} x1="0" y1=".15" x2=".97" y2=".86">
          <stop stopColor="#e3e2dd" /><stop offset=".45" stopColor="#deded9" /><stop offset="1" stopColor="#eef0e9" />
        </linearGradient>
        <linearGradient id={ochre} x1="0" y1="1" x2="1" y2="0">
          <stop stopColor="#a39022" /><stop offset=".49" stopColor="#b69d1e" /><stop offset="1" stopColor="#a48716" />
        </linearGradient>
      </defs>
      <rect width="1000" height="500" fill={`url(#${pearl})`} />
      <path d="M0 418Q169 397 290 398Q409 397 497 429Q566 430 653 415Q800 376 998 399V450Q810 424 653 453Q550 474 455 459Q233 427 0 455Z"
        fill="#f8f5e9" opacity=".43" />
      <path d="M5 290Q209 279 308 312Q398 345 467 356Q590 368 739 313Q883 278 997 314M6 327Q213 306 321 348Q399 381 486 384Q596 385 734 348Q892 315 997 342"
        fill="none" stroke="#939484" strokeWidth="4" opacity=".1" />
      <path d="M451 15H547V86Q547 107 531 112L500 124L465 112Q451 105 451 89Z" fill={`url(#${ochre})`} />
      <path d="M487 38L484 31L492 33L496 26L502 32L511 29L509 38ZM486 55Q475 47 472 58Q468 70 480 71
        Q491 72 490 62M486 49Q502 45 511 49Q524 54 519 71L508 89L496 99L483 88L477 80Q488 75 493 64L495 55"
        fill="none" stroke="#fff1b8" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" aria-label="Lion shield" />
      <Legend x={423} y={446} width={219} size={54} weight={870} ink="#213363">NUEVO</Legend>
      <Legend x={620} y={446} width={165} size={54} weight={870} ink="#a38a16">LEÓN</Legend>
      <Legend y={476} width={363} size={19} weight={865} ink="#263331">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
      <Seal x={103} y={429} ink="#767e72" />
      <g transform="translate(919 434)" fill="none" stroke="#8a8d7f" strokeWidth="3">
        <path d="M-22 -28H22V23L0 40L-22 23Z" /><path d="M-16 -21H16V19L0 31L-16 19ZM0 -23V25M-12 14L-6 -8L0 9L7 -8L13 14M-4 -28V-38L0 -43L4 -38V-28" />
      </g>
    </MexicoPassenger>
  );
}
