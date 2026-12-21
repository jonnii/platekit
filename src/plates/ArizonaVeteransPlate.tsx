"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { Star } from "../internal/BaselinePlate.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { BEBAS_NEUE_400 } from "../internal/registrationGlyphs.js";
import VariantPlate, { Sticker } from "../internal/VariantPlate.js";
import { Legend } from "../internal/SeriesPlate.js";

function VeteransFlag() {
  const cloth = useId();
  const flag = "M48 177Q93 161 129 181Q155 195 178 203Q215 203 235 248Q263 275 258 337Q235 315 204 315Q173 315 153 305Q116 287 79 303Z";
  return <>
    <defs><clipPath id={cloth}><path d={flag} /></clipPath></defs>
    <path d="M38 151L99 381" stroke="#ecd35b" strokeWidth="4" strokeLinecap="round" />
    <path d={flag} fill="#f9f3e5" />
    <g clipPath={`url(#${cloth})`}>
      {Array.from({ length: 7 }, (_, i) => (
        <path key={i} d="M34 173Q82 158 125 178Q150 197 172 196Q226 196 267 246"
          fill="none" stroke="#c84730" strokeWidth="10" transform={`translate(0 ${i * 17})`} />
      ))}
      <path fill="#1d2e6e" d="M44 175Q91 160 128 181Q154 196 165 197L188 262
        Q161 267 143 252Q108 233 65 245Z" />
      <g fill="#eee9dc">
        {Array.from({length: 31}, (_, i) => {
          const r = Math.floor(i/6), c = i%6;
          return <Star key={i} x={52+c*16+r*3} y={179+r*12+c*c*.65} size={7} fill="#eee9dc" />;
        })}
      </g>
    </g>
  </>;
}

export default function ArizonaVeteransPlate(props: PlateProps) {
  const metal = useId();
  return <VariantPlate {...props} jurisdiction="Arizona" background={`url(#${metal})`}>
    <defs><linearGradient id={metal} x1=".1" x2=".83" y2="1">
      <stop stopColor="#f5f2f6" /><stop offset=".46" stopColor="#fbf9f8" /><stop offset="1" stopColor="#eee9e6" />
    </linearGradient></defs>
    <rect x="17" y="16" width="968" height="469" rx="22" fill="none" stroke="#d4c7cc" strokeWidth="3.4" />
    <VeteransFlag />
    <path d="M33 411H225M801 411H981" stroke="#a82e24" strokeWidth="16" />
    <path d="M33 437H225M801 437H981" stroke="#23236a" strokeWidth="16" />
    <Legend x={519} y={77} width={489} size={76} ink="#24235d" weight={800}>ARIZONA</Legend>
    <Legend x={514} y={439} width={554} size={59} ink="#af3428" weight={800}>VETERAN</Legend>
    {props.registrationStickerAreas && <Sticker x={850} y={27} width={118} height={94} color="#57515d" />}
    <Registration text={cleanRegistration(props.plate)} face={BEBAS_NEUE_400} x={628} y={381}
      fontSize={349} width={664} textAnchor="middle" fixedPitch fill="#191951" />
  </VariantPlate>;
}
