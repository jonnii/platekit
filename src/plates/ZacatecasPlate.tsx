"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import MexicoPassenger from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function ZacatecasPlate(props: PlateProps) {
  const sheet = useId();
  const hills = useId();
  return <MexicoPassenger {...props} jurisdiction="Zacatecas" marker="T" ink="#74372c"
    markerInk="#ad3f42" top={133} bottom={350} field="#f1f5e7">
    <defs>
      <linearGradient id={sheet} x2="0" y2="1">
        <stop stopColor="#a6a897" /><stop offset=".1" stopColor="#d8ddc9" />
        <stop offset=".39" stopColor="#eaf3e9" /><stop offset=".8" stopColor="#f8f9ec" />
        <stop offset="1" stopColor="#efeee0" />
      </linearGradient>
      <linearGradient id={hills} x2="0" y2="1">
        <stop stopColor="#e6767b" /><stop offset=".64" stopColor="#f1866a" /><stop offset="1" stopColor="#ba6e56" />
      </linearGradient>
    </defs>
    <rect width="1000" height="500" fill={`url(#${sheet})`} />
    <path d="M14 425Q62 429 121 423Q238 405 300 363L309 359L342 382L363 374L386 363L423 364
      L451 382L483 364L499 358L518 368Q575 403 660 404Q812 413 985 390V484H14Z" fill={`url(#${hills})`} />
    <path d="M15 442Q141 445 233 427L262 421L305 389L329 380L351 382L379 366L412 371L433 400
      L444 394Q508 403 540 414Q604 421 684 422L985 418V484H15Z" fill="#d76852" opacity=".79" />
    <path d="M16 456L144 453L231 445L264 443Q312 416 357 413L366 404L367 390L371 390L371 380
      L375 380V392L383 397L383 408Q433 408 460 430Q482 439 519 451L718 453Q872 446 988 456V485H16Z" fill="#a4503b" opacity=".77" />
    <path d="M281 120H725" stroke="#b34554" strokeWidth="8" opacity=".83" />
    <Legend y={83} width={442} size={67} ink="#9e3742" x={503}>ZACATECAS</Legend>
    <Legend y={111} width={438} size={25} ink="#6e6260" x={503}>TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
    <g transform="translate(92 447)" fill="none">
      <circle r="34" fill="#99a79b" stroke="#eeece3" strokeWidth="5" />
      <circle r="26" stroke="#e1e2d5" strokeWidth="2.6" strokeDasharray="4 3" />
      <path fill="#7a887e" d="M-17 -7L-5 -16L8 -13L14 -5L7 1L18 8L9 15L-2 12L-10 6L-15 8Z" />
    </g>
    <g transform="translate(884 410)" fill="none" stroke="#efdfc6">
      <path d="M0 0H57L55 44Q49 65 29 68Q7 63 2 44Z" strokeWidth="4" />
      <path d="M7 8H50M9 29L19 23L28 27L38 19L49 23" strokeWidth="3" />
    </g>
  </MexicoPassenger>;
}
