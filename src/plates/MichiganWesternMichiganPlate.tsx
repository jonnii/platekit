"use client";

import type { PlateProps } from "../types.js";
import MichiganSpecialty from "../internal/MichiganSpecialty.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function MichiganWesternMichiganPlate(props: PlateProps) {
  return <MichiganSpecialty {...props} start={331} end={872} footer="WESTERN MICHIGAN UNIVERSITY" color="#522c19" width={511}>
    <circle cx="158" cy="258" r="110" fill="#502b1c" stroke="#e8b646" strokeWidth="7" />
    <Legend x={158} y={318} width={151} size={160} font="serif" weight={900} ink="#edc448">W</Legend>
  </MichiganSpecialty>;
}
