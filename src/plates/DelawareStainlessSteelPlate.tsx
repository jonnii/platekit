"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { PLATE_SANS } from "../internal/BaselinePlate.js";
import VariantPlate from "../internal/VariantPlate.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { BARLOW_CONDENSED_700, type RegistrationFace } from "../internal/registrationGlyphs.js";
import { PLATE_OUTLINE } from "../internal/PlateSvg.js";

const steelDies: RegistrationFace = { id: "delaware-steel", glyphs: {
  ...BARLOW_CONDENSED_700.glyphs,
  2: [443, "M20 -536C20 -635 105 -710 206 -710C312 -710 393 -639 393 -539C393 -430 332 -358 226 -259C147 -186 124 -139 118 -92H397V0H17V-85C24 -172 77 -248 161 -327C260 -421 292 -476 292 -538C292 -588 256 -619 209 -619Q132 -619 122 -520Z"],
  5: [439, "M55 -701H394V-609H145L135 -503Q173 -515 220 -512C331 -509 395 -432 395 -315V-179C395 -65 314 0 213 0C112 0 34 -60 20 -160L116 -185Q134 -90 213 -90Q297 -90 297 -175V-313Q297 -411 215 -411Q151 -411 113 -381L28 -389Z"],
  7: [429, "M18 -703H390V-620L314 -401Q241 -198 243 0H142C143 -236 216 -441 271 -611H18Z"],
  8: [439, "M215 -707C308 -707 378 -650 378 -557V-508Q378 -435 338 -398C382 -362 402 -310 402 -249V-181C402 -68 331 4 215 4C106 4 35 -70 35 -182V-248Q35 -347 98 -398Q54 -441 54 -511V-556C54 -648 124 -707 215 -707Z M215 -618Q154 -618 154 -556V-502Q154 -438 215 -438Q278 -438 278 -503V-557Q278 -618 215 -618Z M215 -347Q135 -347 135 -263V-183Q135 -87 216 -87Q302 -87 302 -184V-261Q302 -347 215 -347Z"],
}};

export default function DelawareStainlessSteelPlate(props: PlateProps) {
  const id = useId();
  const serial = cleanRegistration(props.plate);
  return <VariantPlate {...props} jurisdiction="Delaware" background={`url(#${id}-black)`}
    mountingPoints={[[117,37],[113,467],[894,46],[892,464]]}>
    <defs>
      <linearGradient id={`${id}-black`} x1=".17" y1=".1" x2=".77" y2=".95">
        <stop stopColor="#222222" /><stop offset=".52" stopColor="#19191a" /><stop offset="1" stopColor="#26282a" />
      </linearGradient>
      <linearGradient id={`${id}-steel`} x1=".22" y1="0" x2=".68" y2="1">
        <stop stopColor="#f0f0ed" /><stop offset=".29" stopColor="#d5d6d4" />
        <stop offset=".67" stopColor="#e4e5e1" /><stop offset="1" stopColor="#b6b7b2" />
      </linearGradient>
    </defs>
    <rect {...PLATE_OUTLINE} fill="none" stroke="#47423a" strokeOpacity=".54" strokeWidth="3" />
    <text x="510" y="78" textAnchor="middle" textLength="558" lengthAdjust="spacingAndGlyphs"
      fontFamily={PLATE_SANS} fontSize="77" fontWeight="300" fill="#222325"
      stroke={`url(#${id}-steel)`} strokeWidth="2.2">DELAWARE</text>
    <Registration text={serial} face={steelDies} x={508} y={380} fontSize={Math.min(393, 3150 / Math.max(1, serial.length))}
      width={905} textAnchor="middle" letterSpacing={13} fill={`url(#${id}-steel)`} fillRule="evenodd" stroke="#d9d8d2" strokeWidth=".8" />
  </VariantPlate>;
}
