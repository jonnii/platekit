"use client";

import { useId } from "react";
import { UT_NAME } from "../internal/traces/ut.js";
import { TracedLettering } from "../internal/Lettering.js";
import type { PlateProps } from "../types.js";
import VariantPlate, { Bead, Serial, Stamp, Sticker } from "../internal/VariantPlate.js";

export default function UtahSkierPlate(props: PlateProps) {
  const snow = useId();
  return <VariantPlate {...props} jurisdiction="Utah" background="#eeeeef">
    <defs>
      <linearGradient id={snow} x2="0" y2="1">
        <stop stopColor="#bbb1c5" /><stop offset=".37" stopColor="#f7f6fa" /><stop offset="1" stopColor="#dfdbe6" />
      </linearGradient>
    </defs>
    <rect x="22" y="123" width="956" height="354" rx="22" fill={`url(#${snow})`} />
    <path fill="#ad4622" d="M22 162V48Q22 21 48 21H952Q978 21 978 48V162H730Q500 93 270 162Z" />
    <g fill="none" stroke="#dc853e" opacity=".56" strokeWidth="6">
      {[49,169,786,900].map(x => <path key={x} transform={`translate(${x})`}
        d="M0 116L13 83L33 110L49 85L56 131M5 66L15 49L30 72L46 55L60 80M27 92V117M4 132L14 122L31 141L45 126L59 139" />)}
    </g>
    <path fill="#fff" opacity=".65" d="M24 189L109 166L141 200L190 159L238 175L310 151L362 182L399 156L468 176L575 145L639 181L738 168L834 208L915 173L975 184V247L764 207L680 241L601 192L527 238L415 192L288 239L174 225L114 256L24 218Z" />
    {/* Downhill skier printed behind the break in the serial. */}
    <g fill="#9684a2" opacity=".66">
      <circle cx="520" cy="251" r="22" />
      <path d="M510 271Q531 264 550 288L577 321L569 333L535 311L503 345L543 358L561 405L543 410L521 377L465 366L459 345L480 309L442 311L425 294L434 284L452 294L479 283Z" />
      <path stroke="#84798f" strokeWidth="5" fill="none" d="M403 220L470 396M573 322L640 192M415 411Q489 416 630 387M398 431L595 409" />
    </g>
    <path fill="#fff" opacity=".72" d="M19 437Q225 432 400 382T775 404T981 418V463Q689 405 564 425T20 466Z" />
    <Bead />
    <TracedLettering text="UTAH" fill="#fff" stroke="#51241c" strokeWidth={5} paintOrder="stroke"
      transform="translate(0 11)" paths={[{ d: UT_NAME() }]} />
    <Stamp text="LIFE ELEVATED" top={148} height={16} width={297} ink="#422032" />
    <Stamp text="GREATEST SNOW ON EARTH" top={452} height={22} width={588} ink="#422032" />
    <Serial plate={props.plate} start={43} end={960} top={186} bottom={401} ink="#101747" gap={[429,574]} weight={31} />
    {props.registrationStickerAreas && <><Sticker x={64} y={57} /><Sticker x={831} y={57} /></>}
  </VariantPlate>;
}
