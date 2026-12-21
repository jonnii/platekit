"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { Legend } from "../internal/SeriesPlate.js";
import VariantPlate from "../internal/VariantPlate.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { BEBAS_NEUE_400, type RegistrationFace } from "../internal/registrationGlyphs.js";

const porcelainDies: RegistrationFace = { id: "delaware-porcelain", glyphs: {
  ...BEBAS_NEUE_400.glyphs,
  0: [435, "M220 -707C322 -707 410 -630 410 -549V-166C410 -67 320 1 218 1C111 1 26 -68 26 -166V-546C26 -636 114 -707 220 -707Z M219 -619C166 -619 130 -582 130 -536V-170C130 -122 164 -86 219 -86C272 -86 308 -123 308 -170V-536C308 -581 270 -619 219 -619Z"],
  7: [443, "M20 -710H383Q398 -664 389 -617L269 0H163L281 -615Q282 -626 272 -626H9Z"],
  9: [429, "M213 -704C326 -704 401 -632 401 -532V-164C401 -69 327 2 214 2Q95 2 40 -122L127 -155Q157 -85 213 -85Q299 -85 299 -176V-292Q264 -272 218 -272C105 -272 22 -340 22 -441V-536C22 -637 105 -704 213 -704Z M215 -616C162 -616 123 -582 123 -526V-442C123 -392 161 -358 216 -358Q278 -358 299 -405V-530Q299 -616 215 -616Z"],
}};

export default function DelawareBlackPorcelainPlate(props: PlateProps) {
  const id = useId();
  const serial = cleanRegistration(props.plate);
  const cut = serial.length > 3 ? serial.length - 3 : serial.length;
  const ink = "#e2f0f4";
  const size = Math.min(378, 3110 / Math.max(1, serial.length));
  return <VariantPlate {...props} jurisdiction="Delaware" background={`url(#${id}-enamel)`}
    mountingPoints={[[123,41],[124,458],[887,36],[891,457]]}>
    <defs>
      <linearGradient id={`${id}-enamel`} x1=".25" y1="1" x2=".88" y2="0">
        <stop stopColor="#17171a" /><stop offset=".61" stopColor="#1e2021" /><stop offset="1" stopColor="#333538" />
      </linearGradient>
    </defs>
    <rect x="8" y="8" width="984" height="481" rx="27" fill="none" stroke="#111213" strokeWidth="3.5" />
    <path d="M38 484H953Q976 484 989 461M27 11Q15 19 15 40" fill="none" stroke="#4d4c47" strokeOpacity=".58" strokeWidth="2" />
    <Legend x={558} y={130} width={245} size={102} ink={ink} weight={600}>DEL.</Legend>
    {cut < serial.length ? <>
      <Registration text={serial.slice(0, cut)} face={porcelainDies} x={215} y={426} fontSize={size}
        width={326} textAnchor="middle" letterSpacing={3} fill={ink} fillRule="evenodd" />
      <path d="M420 267L437 290 421 317 402 292Z" fill={ink} />
      <Registration text={serial.slice(cut)} face={porcelainDies} x={710} y={425} fontSize={size}
        width={505} textAnchor="middle" letterSpacing={3} fill={ink} fillRule="evenodd" />
    </> : <Registration text={serial} face={porcelainDies} x={500} y={426} fontSize={size}
      width={860} textAnchor="middle" letterSpacing={12} fill={ink} fillRule="evenodd" />}
  </VariantPlate>;
}
