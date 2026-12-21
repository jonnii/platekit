"use client";

import type { PlateProps } from "../types.js";
import MichiganSpecialty from "../internal/MichiganSpecialty.js";

export default function MichiganAirForceVeteranPlate(props: PlateProps) {
  return <MichiganSpecialty {...props} series="veteran" footer="VETERAN" color="#265189">
    <rect x="71" y="162" width="229" height="213" fill="#165a9b" />
    <g transform="translate(186 294)" fill="#fff">
      {[-1, 1].map(sign => <path key={sign} transform={`scale(${sign} 1)`}
        d="M89 -99L78 -120L57 -80ZM91 -96L74 -65L10 -18L2 -34ZM69 -55L55 -29Q41 -6 13 -13ZM17 -2L41 12L19 26L11 12Z" />)}
      <circle r="10" />
      <path d="M0 15L16 26L0 38L-16 26Z" />
      <g fontWeight="bold" fontSize="21" textAnchor="middle">
        {Array.from("U.S. AIR FORCE", (letter, i) =>
          <text key={i} y="71" transform={`scale(1.6 1) rotate(${52 - i * 8})`}>{letter}</text>)}
      </g>
    </g>
  </MichiganSpecialty>;
}
