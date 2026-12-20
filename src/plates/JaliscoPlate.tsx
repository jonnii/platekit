"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function JaliscoPlate(props: PlateProps) {
  const sheet = useId();
  return <MexicoPassenger {...props} jurisdiction="Jalisco" markerInk="#e36b29" top={129} bottom={345} field="#f3f4ee">
    <defs><linearGradient id={sheet} x2=".2" y2="1">
      <stop stopColor="#f4f6f4" /><stop offset=".81" stopColor="#f2efe6" /><stop offset="1" stopColor="#ded1bf" />
    </linearGradient></defs>
    <rect width="1000" height="500" fill={`url(#${sheet})`} />
    <path d="M341 18H444V120H341ZM564 18H660V120H564Z" fill="#18b8cc" />
    <path d="M341 120V101L356 103Q358 88 370 80L370 71L383 66L388 55L388 42L395 37L400 16
      L407 31L407 47L412 52L410 66L424 75L423 85L438 106L444 119Z" fill="#223439" />
    <path fill="#e18b48" d="M353 106L387 93L437 108V119H352ZM372 84H420V92H372ZM384 66H411V74H384Z" />
    <path fill="#f5e4bd" d="M361 109H367V116H361ZM379 105H385V114H379ZM403 103H410V113H403Z
      M420 108H425V117H420ZM384 80H389V89H384ZM394 53H399V62H394Z" />
    <path fill="#f19642" d="M565 112L585 65L582 22L605 50L624 83L641 59L659 66L656 120H565Z" />
    <path fill="#24343c" d="M561 120L576 22L611 80L624 18L632 18L627 67L660 24L646 118H636L645 58L616 119
      L588 58L572 120Z" />
    <path fill="#f5edd5" d="M579 31L605 82L592 104ZM633 59L648 37L635 84Z" />
    <g transform="translate(500 67)" fill="#657181">
      <path d="M-16 -38L-8 -46H8L22 -34L17 -22L7 -17L7 -8L18 -3L26 10L22 31H10L10 19L4 12
        L4 34H-4V12L-10 20V31H-22L-24 10L-16 -2L-6 -8V-19L-15 -22Z" />
      <path d="M-24 26Q-21 49 1 50Q21 45 26 27" stroke="#e37a36" strokeWidth="8" fill="none" />
    </g>
    <Legend y={433} width={291} size={66} ink="#424652">JALISCO</Legend>
    <rect x="356" y="447" width="284" height="32" rx="12" fill="#f47c25" />
    <Legend y={468} width={255} size={19} ink="#fff7d8">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
    <Legend y={442} width={67} size={17} ink="#494745" x={799}>MÉXICO</Legend>
    <Seal x={78} y={442} ink="#848070" />
    <g transform="translate(912 445)" stroke="#70757d" strokeWidth="3" fill="none">
      <path d="M-19 -12L-24 -3L-17 24L0 32L16 24L23 -3L16 -12ZM-9 -12L-11 -23L0 -32L13 -23L10 -13
        M-14 1L-9 16L0 22L9 16L14 1L7 -3L0 3L-8 -3Z" />
      <path d="M-1 0V22M-13 7L13 7" />
    </g>
  </MexicoPassenger>;
}
