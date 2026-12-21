"use client";

import type { PlateProps } from "../types.js";
import MichiganSpecialty from "../internal/MichiganSpecialty.js";
import { Legend } from "../internal/SeriesPlate.js";
import { Star } from "../internal/BaselinePlate.js";

export default function MichiganArmyVeteranPlate(props: PlateProps) {
  return <MichiganSpecialty {...props} series="veteran" footer="VETERAN" color="#141414">
    <g fill="#080909" stroke="#080909" strokeWidth="7">
      <rect x="93" y="157" width="192" height="180" rx="11" />
      <rect x="93" y="348" width="192" height="65" rx="9" />
      <g stroke="#f7cd27" strokeWidth="4">
        <rect x="98" y="162" width="182" height="170" rx="9" />
        <rect x="98" y="353" width="182" height="55" rx="4" />
        <Star x={189} y={248} size={140} fill="#111" />
      </g>
    </g>
    <Star x={189} y={248} size={88} fill="#fff" />
    <Legend x={189} y={397} width={151} size={43} font="condensed" ink="#fff">U.S.ARMY</Legend>
  </MichiganSpecialty>;
}
