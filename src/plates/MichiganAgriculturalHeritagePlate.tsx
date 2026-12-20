"use client";

import type { PlateProps } from "../types.js";
import MichiganSpecialty from "../internal/MichiganSpecialty.js";

export default function MichiganAgriculturalHeritagePlate(props: PlateProps) {
  return <MichiganSpecialty {...props} footer="AGRICULTURAL HERITAGE" color="#20653a" width={501} size={35} start={314} end={860}>
    {Array.from({ length: 16 }, (_, i) => <path key={i} transform={`translate(161 178) rotate(${i*22.5})`}
      d="M0 0L-18 -92H18Z" fill="#ffce39" />)}
    <path fill="#208841" d="M21 122Q132 84 291 171L286 289Q94 165 21 167ZM21 195Q105 173 191 211L24 363Z" />
    <path fill="#d62326" d="M111 237L167 174L221 237V343H111Z" stroke="white" strokeWidth="8" />
    <rect x="145" y="292" width="42" height="51" fill="#fff" rx="0" />
    <rect x="158" y="235" width="17" height="19" fill="#fff" rx="0" />
    <rect x="225" y="201" width="38" height="141" fill="#65655c" rx="0" />
  </MichiganSpecialty>;
}
