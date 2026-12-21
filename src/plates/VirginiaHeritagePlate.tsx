"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { Legend } from "../internal/SeriesPlate.js";
import VariantPlate, { Bead, Sticker } from "../internal/VariantPlate.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { VIRGINIA_SPECIALTY_DIES } from "../internal/virginiaSpecialtyRegistration.js";

export default function VirginiaHeritagePlate(props: PlateProps) {
  const sky = useId();
  const serial = cleanRegistration(props.plate);
  const ink = "#12275d";
  return <VariantPlate {...props} jurisdiction="Virginia" background={`url(#${sky})`}>
    <defs>
      <linearGradient id={sky} x2="0" y2="1">
        <stop stopColor="#c8eafa" /><stop offset=".5" stopColor="#f3fcff" /><stop offset="1" stopColor="#fff" />
      </linearGradient>
    </defs>
    <g stroke="#302d2a" strokeWidth="6">
      <path d="M13 209Q152 131 266 83Q388 36 553 102M61 169L102 77M28 196L187 221" fill="none" />
      <path fill="#187944" d="M120 91Q93 65 124 44Q141 37 158 40L143 63Q175 51 194 66Q180 94 146 104L128 108Z
        M133 252Q122 231 143 225Q160 221 170 207L181 219 170 235Z
        M169 224Q182 197 201 215L210 237Q187 243 169 224Z
        M311 58Q285 16 254 25Q265 56 311 58M308 72Q275 75 291 110ZM395 70Q423 25 451 51L423 76ZM486 86Q531 68 565 127Z" />
    </g>
    {[[227,68],[254,82],[267,56],[301,71],[335,60],[357,78],[394,75],[432,71],[485,67],[512,79]].map(([x,y], index) =>
      <g key={x} transform={`translate(${x} ${y}) rotate(${(index * 39) % 180}) scale(${index % 3 === 0 ? 1 : .74})`} fill="#fff" stroke="#777d73" strokeWidth="2">
        <path d="M0 -4C-33 -30 28 -34 4 -3C34 -27 39 27 5 4C26 36 -26 33 -4 3C-38 24 -33 -25 0 -4Z" />
        <circle r="6" fill="#b9ac43" />
      </g>)}
    <g fill="#c61726" stroke="#391e22" strokeWidth="5" strokeLinejoin="round">
      <path d="M91 186L107 284Q62 306 26 270L87 184Q103 123 157 110L194 88L181 130Q164 196 91 186Z" />
      <path d="M105 177Q23 163 40 43L59 72L59 32L77 66L87 38Q90 90 137 122Z" />
      <path d="M173 115L201 133L166 152L150 128Z" fill="#1f1b24" />
      <path d="M191 120L218 129L190 139Z" fill="#f57324" />
    </g>
    <path fill="none" stroke="#702627" strokeWidth="3" strokeLinecap="round" d="M42 68Q43 110 80 143
      M55 61Q55 95 95 124M68 68Q73 97 112 118M82 83Q89 109 117 121M82 194Q65 234 54 265M89 203L79 274M96 214L99 273" />
    <path fill="#a22529" d="M127 147Q111 163 106 186Q146 177 167 150L158 144Z" />
    <circle cx="168" cy="126" r="4" fill="#e7d5ad" />
    <Legend x={493} y={467} width={483} size={109} ink="#c21d2e" font="serif">VIRGINIA</Legend>
    <Bead opacity={.12} />
    <Registration text={serial} face={VIRGINIA_SPECIALTY_DIES} x={570} y={377} width={701}
      fontSize={Math.min(312, 2550 / Math.max(serial.length, 1))} letterSpacing={4} textAnchor="middle"
      fill={ink} stroke={ink} strokeWidth={2} strokeLinejoin="round" fillRule="evenodd" />
    {props.registrationStickerAreas && <>
      <Sticker x={50} y={411} width={98} height={30} color={ink} />
      <Sticker x={852} y={411} width={98} height={30} color={ink} />
    </>}
  </VariantPlate>;
}
