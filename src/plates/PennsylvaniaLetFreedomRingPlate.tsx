"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import VariantPlate, { Serial } from "../internal/VariantPlate.js";
import { PLATE_SERIF } from "../internal/BaselinePlate.js";

export default function PennsylvaniaLetFreedomRingPlate(props: PlateProps) {
  const arch = useId();
  return <VariantPlate {...props} jurisdiction="Pennsylvania" background="#faf6d8">
    <defs><path id={arch} d="M258 102Q500 64 742 102" /></defs>
    <g fill="#ba1731" textAnchor="middle">
      <text fontFamily="var(--font-plate-ny, sans-serif)" fontSize="76" letterSpacing="4">
        <textPath href={`#${arch}`} startOffset="50%" textLength="474" lengthAdjust="spacingAndGlyphs">PENNSYLVANIA</textPath>
      </text>
      <text x="500" y="468" fontFamily={PLATE_SERIF} fontSize="48" textLength="471" lengthAdjust="spacingAndGlyphs">LET FREEDOM RING</text>
    </g>
    <g transform="translate(0 -49) scale(1 1.22) rotate(-12 500 255)" fill="#c8c6be">
      <path d="M405 165L419 144L468 151V137H529V151L585 144L596 165L582 187L532 179H469L417 187Z" />
      <path d="M489 183L479 193Q447 197 443 238Q438 297 411 307L407 322Q501 348 593 322L589 307Q561 296 557 238Q553 197 521 193L511 183Z" />
      <path fill="none" stroke="#f4f0d6" strokeWidth="4" d="M443 229Q500 238 557 229M424 300Q498 315 576 300M483 330L493 310L488 296L502 268L500 244L515 229" />
      <circle cx="500" cy="339" r="12" />
      <path fill="none" stroke="#c2bdac" strokeWidth="4" d="M447 162V211M555 162V211M425 316Q500 336 575 316" />
    </g>
    <Serial plate={props.plate} ink="#00355e" start={52} end={948} top={132} bottom={380} weight={31} />
  </VariantPlate>;
}
