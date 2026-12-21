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
    <g opacity="0.43">
      <path fill="#bd6551" d="M0 0H1000V34Q517 45 367 7ZM365 21Q612 68 1000 50V67Q626 80 365 36ZM368 52Q610 89 1000 82V95Q635 106 368 66Z" />
      <path fill="#254e82" d="M18 13Q188 1 381 10Q433 0 472 18L496 29 478 69Q392 66 335 76Q181 89 33 75L14 74Z" />
      {[[51,23,25],[108,14,26],[200,13,30],[292,17,34],[388,13,31],[145,47,30],[252,33,35],[349,47,32],[435,36,30],[59,60,25],[94,58,24]].map(([x,y,size]) =>
        <g key={`${x}-${y}`} transform={`translate(${x} ${y}) scale(1.55 .66)`}><Star x={0} y={0} size={size} fill="#fff5cd" /></g>)}
    </g>
    <Bead />
    <text x="500" y="97" textAnchor="middle" fontFamily={PLATE_SANS} fontWeight="900" fontSize="64" fill="#162662" textLength="523" lengthAdjust="spacingAndGlyphs">IN GOD WE TRUST</text>
    <text x="500" y="411" textAnchor="middle" fontFamily={PLATE_SCRIPT} fontSize="42" fill="#1e3671" textLength="466" lengthAdjust="spacingAndGlyphs">“To Be Rather Than to Seem”</text>
    <CarolinaLegends {...props} motto />
  </VariantPlate>;
}
