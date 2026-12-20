"use client";

import type { PlateProps } from "../types.js";
import MichiganSpecialty from "../internal/MichiganSpecialty.js";
import { Star } from "../internal/BaselinePlate.js";
import { Anchor } from "../internal/Landscape.js";

export default function MichiganMarineCorpsVeteranPlate(props: PlateProps) {
  return <MichiganSpecialty {...props} footer="VETERAN" color="#15151a" start={332}>
    <g transform="translate(181 274)">
      <circle r="104" fill="#171935" stroke="#b79739" strokeWidth="9" strokeDasharray="5 2" />
      <circle r="73" fill="#b50c24" stroke="#f5d67e" strokeWidth="4" />
      <circle r="31" fill="#d7c08d" stroke="#816631" strokeWidth="4" />
      <path d="M-25 -6H25M-22 11H22M0 -30Q-26 0 0 30Q26 0 0 -30Z" stroke="white" fill="none" strokeWidth="4" />
      <path d="M-46 -52L-8 -43L2 -54L12 -43L48 -50L18 -28H-14Z" fill="#e6bb48" />
      <g transform="rotate(36)"><Anchor x={0} y={7} size={96} ink="#dfb84e" /></g>
      {Array.from({ length: 12 }, (_,i) => <g key={i} transform={`rotate(${i*30})`}><Star x={0} y={-89} size={12} fill="#fff" /></g>)}
    </g>
  </MichiganSpecialty>;
}
