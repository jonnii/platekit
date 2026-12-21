"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { BARLOW_CONDENSED_500, type RegistrationFace } from "../internal/registrationGlyphs.js";
import { Legend } from "../internal/SeriesPlate.js";
import VariantPlate, { Bead, Sticker } from "../internal/VariantPlate.js";

const BLUE_DIES: RegistrationFace = {
  id: "california-blue",
  glyphs: {
    ...BARLOW_CONDENSED_500.glyphs,
    0: [420, "M211 -708Q370 -708 370 -554V-155Q370 4 211 4Q49 4 49 -155V-555Q49 -708 211 -708ZM211 -626Q135 -626 135 -550V-154Q135 -78 211 -78Q284 -78 284 -154V-550Q284 -626 211 -626Z"],
    2: [420, "M52 -604Q103 -709 207 -709C301 -709 363 -655 363 -567C363 -491 308 -413 243 -324C187 -248 151 -178 141 -82H348Q366 -82 366 -64V-17Q366 0 348 0H62Q45 0 45 -17V-55C45 -182 93 -271 174 -376C235 -458 278 -522 278 -570Q278 -628 208 -628Q153 -628 117 -569Q108 -556 95 -565L59 -588Q48 -595 52 -604Z"],
    Z: [420, "M52 -682Q52 -700 70 -700H347Q367 -700 367 -680V-638L150 -78H349Q367 -78 367 -62V-17Q367 0 349 0H70Q52 0 52 -16V-60L270 -624H70Q52 -624 52 -640Z"],
  },
};

export default function CaliforniaBluePlate(props: PlateProps) {
  const id = useId();
  const enamel = `${id}-enamel`, emboss = `${id}-emboss`;
  const plate = cleanRegistration(props.plate);
  const gold = "#edbc35";
  return (
    <VariantPlate {...props} jurisdiction="California" background="#132a6d">
      <defs>
        <linearGradient id={enamel} x1=".16" y1="0" x2=".83" y2="1">
          <stop stopColor="#132e78" /><stop offset=".46" stopColor="#142d78" /><stop offset=".72" stopColor="#132b76" /><stop offset="1" stopColor="#16307a" />
        </linearGradient>
        <filter id={emboss} x="-14%" y="-9%" width="128%" height="121%" colorInterpolationFilters="sRGB">
          <feDropShadow dx="-2.5" dy="-3.7" stdDeviation="1.25" floodColor="#d5d8d4" floodOpacity=".64" />
          <feDropShadow dx="3.1" dy="4" stdDeviation="1.55" floodColor="#071331" floodOpacity=".8" />
        </filter>
      </defs>
      <rect width="1000" height="500" fill={`url(#${enamel})`} />
      <Bead opacity={.20} />
      <Legend y={136} width={513} size={63} ink={gold} font="condensed" weight={720}>C A L I F O R N I A</Legend>
      {props.registrationStickerAreas && <>
        <Sticker x={62} y={75} width={152} height={89} color={gold} />
        <Sticker x={789} y={75} width={152} height={89} color={gold} />
      </>}
      {plate.length >= 5 ? <>
        <Registration text={plate.slice(0, 3)} face={BLUE_DIES} x={270} y={413} width={381} fontSize={317}
          textAnchor="middle" fixedPitch fill={gold} fillRule="evenodd" filter={`url(#${emboss})`} />
        <Registration text={plate.slice(3)} face={BLUE_DIES} x={756} y={413} width={408} fontSize={317}
          textAnchor="middle" fixedPitch fill={gold} fillRule="evenodd" filter={`url(#${emboss})`} />
      </> : <Registration text={plate} face={BLUE_DIES} x={500} y={413} width={880} fontSize={317}
        textAnchor="middle" fixedPitch fill={gold} fillRule="evenodd" filter={`url(#${emboss})`} />}
    </VariantPlate>
  );
}
