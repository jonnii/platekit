"use client";

import { useId } from "react";
import { UT_NAME } from "../internal/traces/ut.js";
import { TracedLettering } from "../internal/Lettering.js";
import type { PlateProps } from "../types.js";
import VariantPlate, { Bead, Serial, Stamp, Sticker } from "../internal/VariantPlate.js";

import { DownhillSkier, SkiRange } from "../internal/UtahSkiArtwork.js";

export default function UtahSkierPlate(props: PlateProps) {
  const snow = useId();
  return <VariantPlate {...props} jurisdiction="Utah" background="#eeeeef">
    <defs>
      <linearGradient id={snow} x2="0" y2="1">
        <stop stopColor="#ccc1d4" /><stop offset=".37" stopColor="#ededef" /><stop offset="1" stopColor="#eeeef0" />
      </linearGradient>
    </defs>
    <rect x="22" y="123" width="956" height="354" rx="22" fill={`url(#${snow})`} />
    <path fill="#a74725" d="M22 162V48Q22 21 48 21H952Q978 21 978 48V162H730Q500 93 270 162Z" />
    <g fill="none" stroke="#dc853e" opacity=".56" strokeWidth="6">
      {[49,169,786,900].map(x => <path key={x} transform={`translate(${x})`}
        d="M0 116L13 83L33 110L49 85L56 131M5 66L15 49L30 72L46 55L60 80M27 92V117M4 132L14 122L31 141L45 126L59 139" />)}
    </g>
    <SkiRange ink="#8a7a9a" />
    <DownhillSkier ink="#8d789b" opacity={.64} />
    <Bead />
    <TracedLettering text="UTAH" fill="#fff" stroke="#51241c" strokeWidth={5} paintOrder="stroke"
      transform="translate(0 11)" paths={[{ d: UT_NAME() }]} />
    <Stamp text="LIFE ELEVATED" top={148} height={16} width={277} ink="#422032" />
    <Stamp text="GREATEST SNOW ON EARTH" top={458} height={18} width={532} ink="#422032" />
    <Serial plate={props.plate} start={52} end={957} top={184} bottom={415} ink="#101747" gap={[429,574]} weight={31} />
    {props.registrationStickerAreas && <><Sticker x={64} y={57} /><Sticker x={831} y={57} /></>}
  </VariantPlate>;
}
