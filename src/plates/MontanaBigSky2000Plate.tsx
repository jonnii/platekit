"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { PLATE_SANS } from "../internal/BaselinePlate.js";
import { CountySerial, IDAHO_BORDER, Skull } from "../internal/MontanaHistorical.js";
import VariantPlate from "../internal/VariantPlate.js";

export default function MontanaBigSky2000Plate(props: PlateProps) {
  const sky = useId();
  return <VariantPlate {...props} jurisdiction="Montana" background="#fff">
    <defs>
      <linearGradient id={sky} x2="0" y2="1">
        <stop stopColor="#b7d8ee" /><stop offset=".36" stopColor="white" /><stop offset=".86" stopColor="white" /><stop offset=".87" stopColor="#dbeaf6" /><stop offset="1" stopColor="#cde1ef" />
      </linearGradient>
    </defs>
    <rect x="16" y="22" width="968" height="456" rx="26" fill={`url(#${sky})`} />
    <path fill="#e2c393" d="M293 411L417 398L437 389L515 398L589 381L651 396L735 398L836 412Z" />
    <path fill="white" opacity=".81" d={`${IDAHO_BORDER}H964V125Q877 100 687 161L713 130L435 156L471 124L25 181Z`} />
    <path d="M16 153L142 109L141 145L468 22M527 122L971 21" stroke="white" fill="none" strokeWidth="8" />
    <g fontFamily={PLATE_SANS} fill="#0672ab">
      <path d="M241 143L274 43L295 100L316 43L350 143H324L306 92L294 139L270 91L254 143Z" />
      <text x="347" y="142" fontWeight="700" fontSize="99" textLength="412" lengthAdjust="spacingAndGlyphs">ONTANA</text>
      <text x="32" y="444" fontWeight="700" fontSize="29" opacity=".35">BIG SKY</text>
    </g>
    <Skull x={111} y={426} ink="#2b88ab" scale={1.56} />
    <CountySerial {...props} />
  </VariantPlate>;
}
