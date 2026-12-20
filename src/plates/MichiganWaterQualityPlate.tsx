"use client";

import type { PlateProps } from "../types.js";
import MichiganSpecialty from "../internal/MichiganSpecialty.js";

export default function MichiganWaterQualityPlate(props: PlateProps) {
  return <MichiganSpecialty {...props} footer="Protecting Our Waters" color="#152a54" width={410} size={35} start={314} end={860}>
    <circle cx="241" cy="121" r="19" fill="#f57022" />
    <path fill="#374c91" d="M31 151Q126 89 279 170L281 381H42Z" />
    <path fill="#cf2226" d="M51 357L261 346L231 367H83ZM139 152V330H86ZM158 158L248 303L154 327Z" />
  </MichiganSpecialty>;
}
