"use client";

import type { PlateProps } from "../types.js";
import MichiganSpecialty from "../internal/MichiganSpecialty.js";

export default function MichiganTigersPlate(props: PlateProps) {
  return <MichiganSpecialty {...props} footer="DETROIT TIGERS" color="#111c37" width={429} size={42} start={314} end={860}>
    <path fill="#101c35" d="M71 137Q151 188 211 118L263 161V309L201 361Q113 336 71 386L96 315V241L55 253L94 211L98 170Z" />
    <path fill="#fff" d="M161 187L197 158L226 181V288L193 318L161 308ZM123 182H138V309H123Z" />
    <path fill="none" d="M151 215L247 203M155 232L244 221M155 252L244 241" stroke="#112043" strokeWidth="9" />
  </MichiganSpecialty>;
}
