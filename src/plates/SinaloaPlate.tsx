"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import MexicoPassenger from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function SinaloaPlate(props: PlateProps) {
  const sheet = useId();
  const burgundy = "#77373a";
  return <MexicoPassenger {...props} jurisdiction="Sinaloa" marker="T" field="#e1e3de"
    markerInk="#923e40" ink="#241b18" top={130} bottom={341}>
    <defs>
      <linearGradient id={sheet} x1=".33" x2=".66" y2="1">
        <stop stopColor="#e9ebe8" /><stop offset=".37" stopColor="#e1e2de" />
        <stop offset=".91" stopColor="#d5d8d4" /><stop offset="1" stopColor="#a9b2a5" />
      </linearGradient>
    </defs>
    <rect width="1000" height="500" fill={`url(#${sheet})`} />
    <path d="M13 59V448Q13 482 45 484H955Q986 484 987 450V70" stroke="#909e90" strokeWidth="4.6" fill="none" />
    <g fill="none" stroke="#b8beb5" strokeWidth="5" opacity=".53">
      <path d="M127 44H163V72H134V59H146M128 411H166V449H133V427H151M817 394L835 380L858 384L876 405L871 428L851 445L828 439L816 420Z
        M833 404H856V423H841V415H848M837 68L858 55L882 64L888 88L873 105L851 106L833 91Z" />
    </g>
    <rect x="249" y="20" width="55" height="51" rx="1.5" fill={burgundy} />
    <path fill="#d6d5d1" d="M257 28L270 23L279 27L282 35L278 40L287 46L286 51L294 56L295 67
      L287 62L285 56L275 51L275 46L265 39L260 40L254 33Z" />
    <Legend y={57} width={170} size={44} ink={burgundy} font="serif" x={408}>SINALOA</Legend>
    <path d="M327 65H488" stroke="#a4a49c" strokeWidth="3.2" strokeDasharray="4 3" />
    <Legend y={46} width={229} size={23} ink={burgundy} x={632}>TRANSPORTE PRIVADO</Legend>
    <Legend y={72} width={123} size={23} ink={burgundy} x={632}>AUTOMÓVIL</Legend>
    <Legend y={453} width={226} size={55} ink="#56232b" x={365}>SINALOA</Legend>
    <Legend y={453} width={198} size={55} ink="#56232b" x={652}>MÉXICO</Legend>
    <g transform="translate(518 427)" fill="#8a9c98" stroke="#899994" strokeLinejoin="round">
      <path d="M-2 -34L-11 -40L-23 -51L-14 -49L-2 -44L2 -34L5 -47L18 -51L15 -44L7 -37L2 -30
        L8 -21L3 -16L-3 -18Z" />
      <path fill="#a6b3ad" strokeWidth="2" d="M-14 -22L12 -22L21 -10L29 15L22 36L9 49H-8
        L-23 35L-30 14L-23 -7Z" />
      <path d="M-24 4H23M-27 14H26M-24 24H25M-19 34H19M-16 -12V35M-5 -18V44M7 -16V44M17 -9V35"
        fill="none" stroke="#c4ccc8" strokeWidth="2.5" />
      <path d="M-18 43L18 43L31 53H-32Z" opacity=".75" />
    </g>
    <g transform="translate(75 433)" fill="none">
      <circle r="34" fill="#8e9a8e" /><circle r="31" stroke="#bcc6b9" strokeWidth="3" />
      <circle r="25" stroke="#c0c7b9" strokeWidth="2.4" strokeDasharray="3 2" />
      <path fill="#738178" d="M-18 -4L-7 -16L4 -15L15 -7L7 -3L17 7L7 16L-4 11L-12 12L-17 5L-8 4Z" />
    </g>
  </MexicoPassenger>;
}
