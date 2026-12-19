"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { PLATE_SANS, PLATE_SCRIPT } from "../internal/BaselinePlate.js";
import { CountySerial, IDAHO_BORDER, Skull } from "../internal/MontanaHistorical.js";
import VariantPlate from "../internal/VariantPlate.js";

export default function MontanaBigSky1991Plate(props: PlateProps) {
  const sky = useId();
  const band = useId();
  return <VariantPlate {...props} jurisdiction="Montana" background="#fff">
    <defs>
      <linearGradient id={sky} x2="0" y2="1">
        <stop stopColor="#00afd9" /><stop offset=".17" stopColor="#c7e5f4" /><stop offset=".7" stopColor="#fff" />
      </linearGradient>
      <linearGradient id={band} x2="0" y2="1">
        <stop stopColor="#ffdf34" /><stop offset=".68" stopColor="#ffe94d" /><stop offset="1" stopColor="#d34487" />
      </linearGradient>
    </defs>
    <rect x="16" y="21" width="968" height="456" rx="35" fill={`url(#${sky})`} />
    <path d={`${IDAHO_BORDER}H574M804 396H964V52H516`} fill="none" stroke="#99cdde" strokeWidth="10" />
    <text x="70" y="101" fill="white" fontFamily={PLATE_SANS} fontSize="94" fontWeight="900" textLength="443" lengthAdjust="spacingAndGlyphs">MONTANA</text>
    <path fill={`url(#${band})`} stroke="#c1758d" strokeWidth="3" d="M16 106L59 70L98 108L121 96L179 115L193 103L221 110L263 76L300 56L343 99L380 96L404 110H984V143H395L360 133L329 136L297 98L258 124L225 135L205 129L185 138L130 118L83 132L61 120L16 147Z" />
    <g fill="#0683ad" transform="rotate(-10 666 430)">
      <text x="565" y="451" fontFamily={PLATE_SCRIPT} fontSize="88" textLength="220" lengthAdjust="spacingAndGlyphs">Big Sky</text>
    </g>
    <Skull x={850} y={442} ink="#168bb4" scale={1.35} />
    <CountySerial {...props} top={158} />
  </VariantPlate>;
}
