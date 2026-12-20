"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { Legend } from "../internal/SeriesPlate.js";
import VariantPlate, { Serial, Sticker } from "../internal/VariantPlate.js";
import { ReflectiveSheet } from "../internal/PlateFinish.js";
import { TracedLettering } from "../internal/Lettering.js";
import { CA_NAME } from "../internal/traces/ca.js";

const trim = "M34 9H966Q993 9 993 36L968 457Q968 484 941 484H59Q32 484 32 457L7 36Q7 9 34 9Z";
const printArea = "M49 20H951Q971 20 971 40L948 440Q948 460 928 460H72Q52 460 52 440L29 40Q29 20 49 20Z";

function TahoeMountains({ id }: { id: string }) {
  return <>
    <path fill={`url(#${id}-ridge)`}
      d="M25 202L104 136 132 151 192 116 239 183 295 151 338 184 409 149 475 190 564 144 630 195 685 154 731 184 805 156 835 170 886 138 975 199V262H25Z" />
    <g fill={`url(#${id}-snow)`}>
      <path d="M44 201L93 164 106 150 141 181 109 179 87 199 61 221 57 254 43 252 57 227 63 196Z" />
      <path d="M140 168L185 131 221 181 190 167 168 164Z" />
      <path d="M247 198L288 177 278 193 315 189 296 201 309 208Z" />
      <path d="M344 200L396 163 443 200 420 199 448 214 393 208 360 215 374 199Z" />
      <path d="M482 199L558 159 552 199 566 212 560 223 569 250 540 214 516 200Z" />
      <path d="M567 162L612 198 582 196 574 210Z" />
      <path d="M637 210L679 173 730 209 705 208 724 238 691 215 674 222 678 206 660 206Z" />
      <path d="M738 205L789 180 823 201 841 222 805 207 805 219 782 202Z" />
      <path d="M827 196L883 155 947 199 913 190 925 232 898 195 899 177 871 195 858 210 857 196Z" />
    </g>
  </>;
}

export default function CaliforniaLakeTahoePlate(props: PlateProps) {
  const id = useId();
  const ink = "#18386c";
  return <VariantPlate {...props} jurisdiction="California" background={`url(#${id}-edge)`}>
    <defs>
      <ReflectiveSheet id={`${id}-sheet`} />
      <linearGradient id={`${id}-edge`} x2="0" y2="1">
        <stop stopColor="#a5a8a7" />
        <stop offset=".12" stopColor="#bac4c8" />
        <stop offset=".8" stopColor="#aeb8bf" />
        <stop offset="1" stopColor="#99a5af" />
      </linearGradient>
      <clipPath id={`${id}-print`}><path d={printArea} /></clipPath>
      <linearGradient id={`${id}-sky`} x2="0" y2="1">
        <stop stopColor="#f7b200" />
        <stop offset=".16" stopColor="#ffc325" />
        <stop offset=".37" stopColor="#ffd472" />
        <stop offset=".62" stopColor="#efe7cb" />
        <stop offset="1" stopColor="#edf2ed" />
      </linearGradient>
      <linearGradient id={`${id}-ridge`} x2="0" y2="1">
        <stop stopColor="#92b9cf" />
        <stop offset=".59" stopColor="#9dc4df" />
        <stop offset="1" stopColor="#a4cbe5" />
      </linearGradient>
      <linearGradient id={`${id}-snow`} x2="0" y2="1">
        <stop stopColor="#e8eddf" />
        <stop offset=".62" stopColor="#f0f1e9" />
        <stop offset="1" stopColor="#e4ecea" />
      </linearGradient>
      <linearGradient id={`${id}-lake`} x2="0" y2="1">
        <stop stopColor="#edf2ee" />
        <stop offset=".24" stopColor="#dbe9ee" />
        <stop offset=".52" stopColor="#b5d9ee" />
        <stop offset=".91" stopColor="#19b9f4" />
        <stop offset="1" stopColor="#00abeb" />
      </linearGradient>
      <linearGradient id={`${id}-bead`} x2="0" y2="1">
        <stop stopColor="#fff8de" stopOpacity=".76" />
        <stop offset=".48" stopColor="#fff" stopOpacity=".12" />
        <stop offset="1" stopColor="#0f729e" stopOpacity=".4" />
      </linearGradient>
    </defs>
    <path d={trim} fill={`url(#${id}-sheet)`} />
    <g clipPath={`url(#${id}-print)`}>
      <rect x="20" y="10" width="960" height="253" fill={`url(#${id}-sky)`} />
      <TahoeMountains id={id} />
      <rect x="20" y="261" width="960" height="207" fill={`url(#${id}-lake)`} />
      <path d="M51 27H949Q963 27 963 41L940 438Q940 452 926 452H74Q60 452 60 438L37 41Q37 27 51 27Z"
        stroke={`url(#${id}-bead)`} strokeWidth="3" fill="none" />
      <g transform="translate(11 -13)">
        <TracedLettering text="California" fill="#c51e13" paths={[{ d: CA_NAME() }]} />
      </g>
      <Legend y={444} width={378} size={35} ink="#f8faf5" font="serif" weight={400}>PROTECT LAKE TAHOE</Legend>
    </g>
    {props.registrationStickerAreas && <>
      <Sticker x={49} y={43} width={138} height={94} color={ink} />
      <Sticker x={805} y={47} width={143} height={94} color={ink} />
    </>}
    <Serial plate={props.plate} ink={ink} start={95} end={925} top={210} bottom={414} weight={26} />
  </VariantPlate>;
}
