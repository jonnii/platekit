"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { PLATE_SERIF, Pine } from "../internal/BaselinePlate.js";
import { CountySerial, IDAHO_BORDER } from "../internal/MontanaHistorical.js";
import VariantPlate, { Sticker } from "../internal/VariantPlate.js";

export default function MontanaBigSky2006Plate(props: PlateProps) {
  const sky = useId();
  const name = useId();
  const rocks = useId();
  return <VariantPlate {...props} jurisdiction="Montana" background="#fff">
    <defs>
      <linearGradient id={sky} x2="0" y2="1">
        <stop stopColor="#035167" /><stop offset=".2" stopColor="#93a7b6" /><stop offset="1" stopColor="#fff" />
      </linearGradient>
      <linearGradient id={rocks} x2="0" y2="1">
        <stop stopColor="#fff" /><stop offset=".75" stopColor="#acaa8b" /><stop offset="1" stopColor="#465333" />
      </linearGradient>
      <path id={name} d="M284 143Q496 68 723 128" />
    </defs>
    <rect x="10" y="17" width="980" height="209" rx="23" fill={`url(#${sky})`} />
    <path transform="translate(29 19) scale(.95)" d={`${IDAHO_BORDER}H964V20H30V118`} fill="none" stroke="#d0c39b" strokeWidth="9" />
    <g fontFamily={PLATE_SERIF} fontWeight="bold">
      <text fill="#c3993c" stroke="#533815" strokeWidth="3" fontSize="91" textLength="439" lengthAdjust="spacingAndGlyphs"><textPath href={`#${name}`}>MONTANA</textPath></text>
      <text fill="#553312" x="454" y="151" fontSize="26" textLength="242" lengthAdjust="spacingAndGlyphs">Big Sky Country</text>
    </g>
    <path fill={`url(#${rocks})`} d="M17 475L46 441L74 430L100 398L133 394L160 412L194 384L219 355L236 369L250 357L278 382L292 374L319 404L361 408L380 395L409 419L436 423L454 413L480 427L504 424L540 449L598 445L637 454L668 450L702 460L970 475Z" />
    <path fill="#666849" opacity=".58" d="M59 460L107 408L81 455L135 419L148 434L221 363L205 397L218 391L187 433L238 401L251 367L272 409L305 430L248 405L223 432L211 423L178 455L143 442ZM270 443L298 397L333 416L304 411L339 451L297 417Z" />
    {Array.from({ length: 58 }, (_, i) => <Pine key={i} x={62+i*13} y={452-(i*19%18)+i*.33} size={24+(i*19%18)-i*.33} fill="#4e583c" />)}
    <g transform="translate(13 4)"><CountySerial {...props} top={172} registrationStickerAreas={false} /></g>
    {props.registrationStickerAreas && <Sticker x={827} y={23} width={137} height={82} />}
  </VariantPlate>;
}
