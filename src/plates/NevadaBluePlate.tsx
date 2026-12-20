"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import VariantPlate, { Serial, Sticker } from "../internal/VariantPlate.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function NevadaBluePlate(props: PlateProps) {
  const id = useId();
  const enamel = `${id}-enamel`;
  const gold = `${id}-gold`;
  return (
    <VariantPlate {...props} jurisdiction="Nevada" background="transparent">
      <defs>
        <linearGradient id={enamel} x1="0" y1="0" x2="1" y2=".38">
          <stop stopColor="#2c487e" /><stop offset=".36" stopColor="#183e86" /><stop offset=".72" stopColor="#1c427d" /><stop offset="1" stopColor="#082665" />
        </linearGradient>
        <linearGradient id={gold} x1="0" y1="0" x2=".61" y2="1">
          <stop stopColor="#e5d1a9" /><stop offset=".64" stopColor="#d3b78a" /><stop offset="1" stopColor="#dbc293" />
        </linearGradient>
      </defs>
      <rect x="22" y="14" width="957" height="478" rx="35" fill={`url(#${enamel})`} />
      <rect x="45" y="36" width="908" height="437" rx="29" fill="none" stroke="#102554" strokeWidth="19" />
      <rect x="45" y="36" width="908" height="437" rx="29" fill="none" stroke={`url(#${gold})`} strokeWidth="13" />
      <path d="M41 441V65Q41 32 72 32H924Q957 32 957 65" fill="none" stroke="#efe1ba" strokeWidth="2.8" opacity=".81" />
      <Legend x={464} y={132} width={412} size={92} weight={680} ink="#f0d7a5">NEVADA</Legend>
      <rect x="245" y="403" width="515" height="65" fill="#d1bb91" />
      {props.registrationStickerAreas && <Sticker x={829} y={48} width={125} height={83} color="#f0d7a5" />}
      <Serial plate={props.plate} ink="#ead2a2" start={68} end={924} top={156} bottom={393} weight={32} />
    </VariantPlate>
  );
}
