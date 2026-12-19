"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { PLATE_SANS, PLATE_SCRIPT, Star } from "../internal/BaselinePlate.js";
import CarolinaLegends from "../internal/CarolinaLegends.js";
import VariantPlate, { Bead } from "../internal/VariantPlate.js";

export default function NorthCarolinaNationalMottoPlate(props: PlateProps) {
  const paper = useId();
  return <VariantPlate {...props} jurisdiction="North Carolina" background="#f6edcd">
    <defs>
      <radialGradient id={paper} r=".7"><stop stopColor="#faf6e3" /><stop offset="1" stopColor="#e1d8b0" /></radialGradient>
    </defs>
    <rect width="1000" height="500" fill={`url(#${paper})`} />
    <g opacity=".43">
      <path fill="#a94442" d="M0 0H1000V34Q517 45 367 7ZM365 21Q612 68 1000 50V67Q626 80 365 36ZM368 52Q610 89 1000 82V95Q635 106 368 66Z" />
      <path fill="#24426c" d="M0 0H368V84Q120 49 0 87Z" />
      {Array.from({ length: 16 }, (_,i) => <Star key={i} x={22+(i%8)*45} y={15+Math.floor(i/8)*29} size={24} fill="white" />)}
    </g>
    <Bead />
    <text x="500" y="90" textAnchor="middle" fontFamily={PLATE_SANS} fontWeight="900" fontSize="64" fill="#162662" textLength="508" lengthAdjust="spacingAndGlyphs">IN GOD WE TRUST</text>
    <text x="500" y="404" textAnchor="middle" fontFamily={PLATE_SCRIPT} fontSize="42" fill="#1e3671" textLength="410" lengthAdjust="spacingAndGlyphs">“To Be Rather Than to Seem”</text>
    <CarolinaLegends {...props} motto />
  </VariantPlate>;
}
