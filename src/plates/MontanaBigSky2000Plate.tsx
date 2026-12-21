"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { PLATE_SANS } from "../internal/BaselinePlate.js";
import { CountySerial, Skull } from "../internal/MontanaHistorical.js";
import VariantPlate, { Sticker } from "../internal/VariantPlate.js";

export default function MontanaBigSky2000Plate(props: PlateProps) {
  const sky = useId();
  return <VariantPlate {...props} jurisdiction="Montana" background="#fff">
    <defs>
      <linearGradient id={sky} x2="0" y2="1">
        <stop stopColor="#b7d8ee" /><stop offset=".36" stopColor="white" /><stop offset=".86" stopColor="white" /><stop offset=".87" stopColor="#dbeaf6" /><stop offset="1" stopColor="#cde1ef" />
      </linearGradient>
    </defs>
    <rect x="16" y="22" width="968" height="456" rx="26" fill={`url(#${sky})`} />
    <path fill="#efd0a5" d="M317 415L346 407L430 406L450 394L527 395L547 400L615 399L633 408L714 405L757 408L794 407L853 416Z" />
    <path fill="white" opacity=".83" d="M19 185Q42 183 76 256L55 334L58 359L116 357L146 377L174 361L199 377L219 369L253 384L271 376L301 389L320 385V457L290 444L271 455L247 441L225 453L204 449L188 461L173 431L142 428L119 409L20 414Z" />
    <path fill="#dfeaf4" opacity=".67" d="M103 398L171 359L199 379L225 369L263 387L286 380L310 395L355 370L401 399Z" />
    <path fill="white" opacity=".75" d="M17 172Q72 183 144 155T292 140Q375 153 459 97T673 125Q747 137 823 101T982 100V153Q884 115 791 145T653 168Q574 149 495 161T319 173Q217 156 142 183T17 194Z" />
    <path d="M16 153Q163 93 145 123T173 135L468 22M527 122L870 22" stroke="white" fill="none" strokeWidth="8" />
    <g fontFamily={PLATE_SANS} fill="#0672ab">
      <path d="M241 143L274 43L295 100L316 43L350 143H324L306 92L294 139L270 91L254 143Z" />
      <text x="347" y="142" fontWeight="700" fontSize="99" textLength="412" lengthAdjust="spacingAndGlyphs">ONTANA</text>
      <text x="26" y="441" fontWeight="700" fontSize="29" opacity=".35">BIG SKY</text>
    </g>
    <Skull x={110} y={423} ink="#2b88ab" scale={1.56} />
    <g transform="translate(-30 0)"><CountySerial {...props} registrationStickerAreas={false} /></g>
    {props.registrationStickerAreas && <Sticker x={827} y={23} width={137} height={82} />}
  </VariantPlate>;
}
