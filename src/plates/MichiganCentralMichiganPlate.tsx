"use client";

import type { PlateProps } from "../types.js";
import MichiganSpecialty from "../internal/MichiganSpecialty.js";

export default function MichiganCentralMichiganPlate(props: PlateProps) {
  return <MichiganSpecialty {...props} series="college" footer="CENTRAL MICHIGAN UNIVERSITY" color="#5d102e" width={494} font="condensed" size={44}>
    <path fill="#59102c" stroke="#f6c956" strokeWidth="4" d="M114 189L160 175H236L261 193L238 235H177L192 210H166L132 275H158L175 243H234L213 284L169 303H94L66 286L78 262H45V252H82L90 234H60V224H95L107 201H71V191Z" />
    <path d="M52 318H228" stroke="#f5c947" strokeWidth="16" />
    <path d="M51 313H227" stroke="#5c122f" strokeWidth="12" />
  </MichiganSpecialty>;
}
