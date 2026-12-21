"use client";

import type { PlateProps } from "../types.js";
import MichiganSpecialty from "../internal/MichiganSpecialty.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function MichiganUniversityOfMichiganPlate(props: PlateProps) {
  return <MichiganSpecialty {...props} series="college" footer="GO BLUE" color="#0d1535" font="serif" size={50} width={228}>
    <rect x="50" y="138" width="235" height="252" fill="#091533" />
    <path fill="#ffcc06" d="M82 169H137L167 208L198 169H252V202H239V263H252V294H178V263H190V228L167 259L143 228V263H156V294H82V263H96V202H82Z" />
    <Legend x={167} y={326} size={22} width={170} ink="white" font="serif">UNIVERSITY OF</Legend>
    <Legend x={167} y={357} size={28} width={170} ink="white" font="serif">MICHIGAN</Legend>
  </MichiganSpecialty>;
}
