"use client";

import type { PlateProps } from "../types.js";
import MichiganSpecialty from "../internal/MichiganSpecialty.js";

export default function MichiganCoastGuardVeteranPlate(props: PlateProps) {
  return <MichiganSpecialty {...props} series="veteran" footer="VETERAN" color="#24518d">
    <g transform="translate(189 268)" stroke="#255677" strokeWidth="5" fill="#fcffff">
      {[-1, 1].map(sign => <g key={sign} transform={`scale(${sign} 1)`}>
        <path d="M2 64Q9 95 21 105L26 96Q51 98 71 82Q77 81 89 82Q88 65 102 45L104 27L112 21Q99 4 82 2Q88 25 73 44L59 40L69 60Q55 79 18 69Z" />
        <path d="M-9 -87L22 -56L44 -74L25 -101ZM32 -79L54 -100Q49 -117 66 -120Q87 -118 84 -98Q81 -84 67 -87L47 -64Z" transform="translate(8 10)" />
        <path d="M12 -80L87 -13L101 -28L27 -100Z" />
      </g>)}
      <circle r="74" />
      <circle r="47" />
      <path d="M-30 -22H30V16L0 31L-30 16Z" strokeWidth="3" />
      <path fill="#174e81" d="M-30 -22H30V-3H-30Z" />
      <path d="M-24 -3V17M-12 -3V23M0 -3V28M12 -3V23M24 -3V17" stroke="#b53335" strokeWidth="5" />
      <g fontFamily="serif" fontWeight="bold" fill="#255677" stroke="none" fontSize="17" textAnchor="middle">
        {Array.from("UNITED STATES COAST GUARD", (letter, i) =>
          <text key={i} y="-54" transform={`rotate(${i * 11.5 - 138})`}>{letter}</text>)}
        <text y="66">1790</text>
      </g>
    </g>
  </MichiganSpecialty>;
}
