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
        <stop stopColor="#b4afa1" /><stop offset=".48" stopColor="#f3f4f8" /><stop offset="1" stopColor="#d6ddec" />
      </linearGradient>
    </defs>
    <rect width="1000" height="500" fill={`url(#${sheet})`} />
    <Bead />
    <path d="M47 480Q260 481 466 480H953V493H48Z" fill="#29a3db" />
    <path d="M54 482H947" stroke="#83c0de" strokeWidth="2.7" />
    <g transform="translate(0 3)">
      <path fill="#c84827" stroke="#132039" strokeWidth="2"
        d="M372 146L393 129 383 113 390 108 403 118 435 91 453 82 469 65 477 67 499 55 517 45 528 47 546 34 552 38 566 29 570 18 574 23 568 44 559 54 568 51 551 67 537 68 523 81 504 86 486 107 470 111 455 129 445 136 433 129 417 140 418 146 411 148 402 137 378 151Z" />
      <path stroke="#edb58a" strokeWidth="3" strokeLinecap="round" d="M373 149Q453 106 552 52M401 124L397 116M424 119L424 105M450 104L450 88M473 91L475 73M491 81L496 64M521 65L526 51M543 54L550 39" />
    </g>
    <g fontFamily={PLATE_SERIF} textAnchor="middle">
      <g fontSize="43" fill="#193569" fontStyle="italic">
        <text x="350" y="67" textLength="224" lengthAdjust="spacingAndGlyphs">May 20, 1775</text>
        <text x="665" y="67" textLength="224" lengthAdjust="spacingAndGlyphs">April 12, 1776</text>
      </g>
      <text x="507" y="121" fontSize="58" fill="#ac1e36" fontWeight="bold" textLength="674" lengthAdjust="spacingAndGlyphs">FIRST IN FREEDOM</text>
    </g>
    <path stroke="#85b4d7" strokeWidth="7" d="M40 397H960" />
    <CarolinaLegends {...props} />
  </VariantPlate>;
}
