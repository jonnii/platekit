"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { PLATE_SERIF } from "../internal/BaselinePlate.js";
import CarolinaLegends from "../internal/CarolinaLegends.js";
import VariantPlate, { Bead } from "../internal/VariantPlate.js";

export default function NorthCarolinaFirstInFreedomPlate(props: PlateProps) {
  const sheet = useId();
  return <VariantPlate {...props} jurisdiction="North Carolina" background="#daddde">
    <defs>
      <linearGradient id={sheet} x2="0" y2="1">
        <stop stopColor="#c4c1ba" /><stop offset=".48" stopColor="#f3f4f8" /><stop offset="1" stopColor="#d6ddec" />
      </linearGradient>
    </defs>
    <rect width="1000" height="500" fill={`url(#${sheet})`} />
    <Bead />
    <g fontFamily={PLATE_SERIF} textAnchor="middle">
      <text x="500" y="64" fontSize="41" fill="#193569" fontStyle="italic" textLength="542" lengthAdjust="spacingAndGlyphs">May 20, 1775 · April 12, 1776</text>
      <text x="500" y="120" fontSize="58" fill="#ac1e36" fontWeight="bold" textLength="674" lengthAdjust="spacingAndGlyphs">FIRST IN FREEDOM</text>
    </g>
    <path fill="#c94926" stroke="#9c292a" strokeWidth="2" d="M382 141L406 110L453 82L478 60L501 58L522 43L568 25L573 9L578 40L556 67L530 63L519 80L489 91L470 111L434 117L418 130Z" />
    <path stroke="#f2b175" strokeWidth="4" d="M368 153L562 35" />
    <path stroke="#85b4d7" strokeWidth="7" d="M40 397H960" />
    <CarolinaLegends {...props} />
  </VariantPlate>;
}
