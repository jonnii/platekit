"use client";

import type { PlateProps } from "../types.js";
import MichiganSpecialty from "../internal/MichiganSpecialty.js";
import { Star } from "../internal/BaselinePlate.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function MichiganAirForceVeteranPlate(props: PlateProps) {
  return <MichiganSpecialty {...props} start={331} end={872} footer="VETERAN" color="#265189">
    <rect x="68" y="155" width="229" height="214" fill="#16538a" />
    <g transform="translate(182 261)" fill="#fff">
      {[-1,1].map(sign => <path key={sign} transform={`scale(${sign} 1)`} d="M8 -5L91 -72L74 -87L50 -48L51 -44L7 -14Z
        M9 1L85 -56L61 -12L29 10ZM28 16L51 26L27 47L5 35Z" />)}
      <Star x={0} y={16} size={43} fill="white" />
    </g>
    <Legend x={182} y={349} width={155} size={20} ink="#fff">U.S. AIR FORCE</Legend>
  </MichiganSpecialty>;
}
