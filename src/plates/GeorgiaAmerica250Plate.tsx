"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { Star, PLATE_SERIF } from "../internal/BaselinePlate.js";
import VariantPlate, { Serial, Sticker } from "../internal/VariantPlate.js";

export default function GeorgiaAmerica250Plate(props: PlateProps) {
  const paper = useId();
  return <VariantPlate {...props} jurisdiction="Georgia" background="#f3e8d5">
    <defs>
      <linearGradient id={paper} x2="1" y2=".1">
        <stop stopColor="#e9d4b6" /><stop offset=".44" stopColor="#f0dfc8" /><stop offset="1" stopColor="#faf2e5" />
      </linearGradient>
    </defs>
    <rect width="1000" height="500" fill={`url(#${paper})`} />
    <g opacity=".35">
      <path fill="#566499" d="M0 115H164L66 335L0 290Z" />
      {Array.from({length:12}, (_,i) => <Star key={i} x={9+(i%4)*36} y={130+Math.floor(i/4)*36} size={23} fill="#fff" />)}
      {[0,1,2,3,4].map(i => <path key={i} transform={`translate(${122-i*37} ${118+i*60})`} fill="#d45e53" d="M0 0Q140 51 352 216Q155 99 0 32Z" />)}
    </g>
    <path fill="#11244a" d="M33 164H151L135 181L149 198L158 197L173 222L192 229L210 262L233 278L219 304L222 325L208 361L215 369L181 367L179 386L163 378L73 376L55 361L62 335L51 313L56 287Z" />
    <text x="127" y="331" fontSize="75" fontFamily={PLATE_SERIF} fontStyle="italic" fill="white" textAnchor="middle">1776</text>
    {[[151,222],[179,241],[205,275],[218,316],[206,350]].map(([x,y]) => <Star key={x} x={x!} y={y!} size={28} fill="#be1835" />)}
    <path stroke="#146189" strokeWidth="9" d="M0 10H1000" />
    <path stroke="#b41d2e" strokeWidth="8" d="M0 117H1000" />
    <g fill="#190e09" fontFamily={PLATE_SERIF} textAnchor="middle">
      <text x="500" y="76" fontSize="77" textLength="348" lengthAdjust="spacingAndGlyphs">GEORGIA</text>
      <text x="500" y="106" fontSize="30" fontWeight="bold" textLength="522" lengthAdjust="spacingAndGlyphs">250 Year Anniversary Revolutionary War</text>
    </g>
    <Serial plate={props.plate} ink="#170b08" start={245} end={980} top={144} bottom={365} weight={36} square />
    {props.registrationStickerAreas && <><Sticker x={292} y={405} width={416} /><Sticker x={847} y={406} width={74} height={56} /></>}
  </VariantPlate>;
}
