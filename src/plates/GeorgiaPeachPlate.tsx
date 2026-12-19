"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { PLATE_SANS } from "../internal/BaselinePlate.js";
import VariantPlate, { Bead, Serial, Sticker } from "../internal/VariantPlate.js";

export default function GeorgiaPeachPlate(props: PlateProps) {
  const fruit = useId();
  return <VariantPlate {...props} jurisdiction="Georgia" background="#fff">
    <defs>
      <radialGradient id={fruit} cx=".42" cy=".4" r=".58">
        <stop stopColor="#ffd18d" /><stop offset=".68" stopColor="#fda951" /><stop offset="1" stopColor="#d67839" />
      </radialGradient>
    </defs>
    <Bead opacity={.08} />
    <path fill="#2d663d" d="M473 194Q531 108 626 170L600 171L627 211Q566 164 519 187L547 156Q513 165 491 206Z" />
    <path stroke="#88a367" fill="none" strokeWidth="5" d="M488 188Q543 138 593 164" />
    <path fill={`url(#${fruit})`} d="M477 195C519 175 592 229 565 311Q533 373 466 367Q388 357 379 284C371 212 421 169 477 195Z" />
    <path stroke="#e38f4a" opacity=".66" fill="none" strokeWidth="7" d="M464 193Q526 236 480 333" />
    <text x="500" y="101" textAnchor="middle" fill="#1e1b1d" fontFamily={PLATE_SANS} fontSize="99" fontWeight="500" textLength="523" lengthAdjust="spacingAndGlyphs">GEORGIA</text>
    <Serial plate={props.plate} ink="#211f20" start={69} end={930} top={126} bottom={372} weight={34} square />
    {props.registrationStickerAreas && <><Sticker x={292} y={406} width={416} /><Sticker x={847} y={407} width={74} height={56} /></>}
  </VariantPlate>;
}
