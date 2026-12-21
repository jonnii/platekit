"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { PLATE_SANS, PLATE_SERIF, Star } from "../internal/BaselinePlate.js";
import { Legend } from "../internal/SeriesPlate.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { BEBAS_NEUE_400, type RegistrationFace } from "../internal/registrationGlyphs.js";
import VariantPlate, { Sticker } from "../internal/VariantPlate.js";

const anniversaryDies: RegistrationFace = { id: "massachusetts-250", glyphs: {
  ...BEBAS_NEUE_400.glyphs,
  2: [550, "M10 -496C25 -626 110 -702 250 -702C389 -702 473 -619 473 -507C473 -363 237 -203 206 -127H473V0H-7C5 -150 115 -249 219 -353C301 -435 343 -472 343 -525C343 -569 307 -591 250 -591C190 -591 151 -555 143 -480Z"],
  5: [542, "M95 -690H457V-565H192L164 -449Q215 -469 263 -469C387 -469 488 -356 488 -230C488 -95 387 11 248 11C113 11 27 -67 10 -182L144 -195C154 -135 189 -100 246 -100C316 -100 351 -153 351 -231C351 -315 317 -365 248 -365Q184 -365 135 -306L29 -320Z"],
  0: [489, "M250 -702C407 -702 478 -588 478 -346C478 -110 409 11 250 11C93 11 26 -109 26 -347C26 -584 94 -702 250 -702Z M250 -591C184 -591 162 -520 162 -347C162 -173 184 -100 250 -100C319 -100 339 -170 339 -346C339 -519 319 -591 250 -591Z"],
}};

export default function Massachusetts250Plate(props: PlateProps) {
  const id = useId();
  const serial = cleanRegistration(props.plate);
  return <VariantPlate {...props} jurisdiction="Massachusetts" background="#fff">
    <defs>
      <linearGradient id={`${id}-rim`} x2="0" y2="1">
        <stop stopColor="#fafbfa" /><stop offset=".48" stopColor="#d7d9d9" /><stop offset="1" stopColor="#ebedec" />
      </linearGradient>
      <linearGradient id={`${id}-chrome`} x2="0" y2="1">
        <stop stopColor="#fff" /><stop offset=".43" stopColor="#fdfdfc" />
        <stop offset=".52" stopColor="#cbd1d4" /><stop offset=".61" stopColor="#f1f3f2" /><stop offset="1" stopColor="#fff" />
      </linearGradient>
    </defs>
    <rect x="12" y="8" width="976" height="479" rx="38" fill="#fff" stroke="#969a98" strokeWidth="2.6" />
    <rect x="20" y="16" width="961" height="463" rx="30" fill={`url(#${id}-rim)`} />
    <rect x="31" y="27" width="939" height="440" rx="13" fill="#063c83" stroke="#28558e" strokeWidth="1.5" />
    {Array.from({ length: 13 }, (_, i) => {
      const a = -Math.PI / 2 + i * Math.PI * 2 / 13;
      return <Star key={i} x={Math.round(151 + 89 * Math.cos(a))} y={Math.round(254 + 89 * Math.sin(a))} size={28} fill="#fff" />;
    })}
    <g transform="rotate(-17 153 262)">
      <Legend x={153} y={276} width={122} size={65} font="script" ink="#c1ac76">1776</Legend>
    </g>
    <g fill={`url(#${id}-chrome)`} stroke="#bdc9ce" strokeWidth="2" paintOrder="stroke"
      fontFamily={PLATE_SANS} textAnchor="middle" fontWeight="750" fontSize="157">
      <text x="321" y="263" textLength="119" lengthAdjust="spacingAndGlyphs">M</text>
      <text x="320" y="392" textLength="115" lengthAdjust="spacingAndGlyphs">A</text>
    </g>
    <g fontFamily={PLATE_SERIF} fontWeight="700" fontStyle="italic" textAnchor="middle">
      <text x="505" y="122" fontSize="110" textLength="540" lengthAdjust="spacingAndGlyphs" fill="#e9051b">Massachusetts</text>
      <text x="502" y="445" fontSize="45" textLength="516" lengthAdjust="spacingAndGlyphs" fill="#fafafa">250 Years of Independence</text>
    </g>
    {props.registrationStickerAreas && <Sticker x={834} y={75} width={93} height={24} color="#e7ebeb" />}
    <Registration text={serial} face={anniversaryDies} x={657} y={369} fontSize={Math.min(320, 960 / Math.max(1, serial.length))}
      width={506} textAnchor="middle" fill="#e9eaea" fillRule="evenodd" />
  </VariantPlate>;
}
