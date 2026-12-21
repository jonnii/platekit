"use client";

import { useId } from "react";
import { PLATE_SANS } from "../internal/BaselinePlate.js";
import { Legend } from "../internal/SeriesPlate.js";
import { ARIZONA_SPECIALTY_DIES } from "../internal/arizonaSpecialtyDies.js";
import VariantPlate, { Serial, Sticker } from "../internal/VariantPlate.js";
import type { PlateProps } from "../types.js";

const FACE = { x: 44, y: 34, width: 911, height: 433, rx: 17 };
const STAR = "M501 123L539 241H662L563 313L604 411L501 345L398 411L439 313L340 241H463Z";

export default function ArizonaEducationPlate(props: PlateProps) {
  const id = useId();
  const crest = `${id}-crest`;
  const glow = `${id}-glow`;
  const enamel = `${id}-enamel`;

  return (
    <VariantPlate {...props} jurisdiction="Arizona" background="#fafafa">
      <defs>
        <clipPath id={crest}><rect {...FACE} /></clipPath>
        <radialGradient id={glow} gradientUnits="userSpaceOnUse" cx="0" cy="0" r="454"
          gradientTransform="translate(501 250) scale(1 .56)">
          <stop stopColor="#7b7d7d" />
          <stop offset=".58" stopColor="#464748" />
          <stop offset="1" stopColor="#1e2020" />
        </radialGradient>
        <linearGradient id={enamel} x1="0" x2=".2" y1="0" y2="1">
          <stop stopColor="#1b1919" />
          <stop offset=".75" stopColor="#211e1f" />
          <stop offset="1" stopColor="#191819" />
        </linearGradient>
      </defs>
      <rect x="22" y="17" width="956" height="470" rx="41" fill="#fff" stroke="#d3d3d3" strokeWidth="5" />
      <g clipPath={`url(#${crest})`}>
        <rect {...FACE} fill={`url(#${enamel})`} />
        <path d="M44 33H959V250H44Z" fill={`url(#${glow})`} />
        {Array.from({ length: 13 }, (_, i) => {
          const start = Math.PI + i * Math.PI / 13;
          const end = start + Math.PI / 13;
          const point = (angle: number) => `${(501 + 680 * Math.cos(angle)).toFixed(1)} ${(250 + 680 * Math.sin(angle)).toFixed(1)}`;
          return i % 2 === 0 && <path key={i} d={`M501 250L${point(start)}L${point(end)}Z`} fill="#a3a3a3" opacity="0.04" />;
        })}
        <path d={STAR} fill="#5a5b5b" />
        <rect {...FACE} fill="none" stroke="#111314" strokeWidth="7" />
        <path d="M49 451V54Q49 38 64 38H936Q953 38 953 53" fill="none" stroke="#acacad" strokeWidth="2.5" opacity=".46" />
      </g>
      <Legend x={500} y={102} width={479} size={80} weight={760} ink="#fff">ARIZONA</Legend>
      <text x="500" y="451" textAnchor="middle" fontFamily={PLATE_SANS} fontStyle="italic" fontWeight="650"
        fontSize="28" fill="#eaeaea" textLength="484" lengthAdjust="spacingAndGlyphs">SUPPORTING ARIZONA EDUCATION</text>
      {props.registrationStickerAreas && <Sticker x={844} y={45} width={103} height={86} color="#e7e7e7" />}
      <Serial plate={props.plate} stampedFace={ARIZONA_SPECIALTY_DIES} ink="#fff"
        start={119} end={884} top={149} bottom={371} weight={23} />
    </VariantPlate>
  );
}
