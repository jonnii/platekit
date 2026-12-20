"use client";

import type { PlateProps } from "../types.js";
import MichiganSpecialty from "../internal/MichiganSpecialty.js";
import { Anchor } from "../internal/Landscape.js";

export default function MichiganCoastGuardVeteranPlate(props: PlateProps) {
  return <MichiganSpecialty {...props} start={331} end={872} footer="VETERAN" color="#24518d">
    <g transform="translate(183 270)" stroke="#1b5582" fill="white">
      {[-45,45].map(a => <g key={a} transform={`rotate(${a})`}><Anchor x={0} y={0} size={257} ink="#1b5582" /></g>)}
      <circle r="78" strokeWidth="6" />
      <circle r="54" strokeWidth="5" strokeDasharray="5 3" />
      <path d="M-36 -31H36V15L0 40L-36 15Z" strokeWidth="5" />
      <path fill="#174e81" d="M-36 -31H36V-8H-36Z" />
      <path d="M-25 -7V18M-12 -7V26M0 -7V33M12 -7V26M25 -7V18" stroke="#b53335" strokeWidth="6" />
    </g>
  </MichiganSpecialty>;
}
