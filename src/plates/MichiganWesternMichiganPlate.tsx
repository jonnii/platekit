"use client";

import type { PlateProps } from "../types.js";
import MichiganSpecialty from "../internal/MichiganSpecialty.js";

export default function MichiganWesternMichiganPlate(props: PlateProps) {
  return <MichiganSpecialty {...props} series="college" footer="WESTERN MICHIGAN UNIVERSITY" color="#522c19" width={511}>
    <circle cx="162" cy="258" r="110" fill="#432318" stroke="#ebc444" strokeWidth="8" />
    <path fill="#f6cc38" d="M92 203H133V226H127L136 267L150 203H173L187 267L197 226H190V203H232V226H226L200 324H177L162 262L146 324H123L98 226H92Z" />
  </MichiganSpecialty>;
}
