"use client";

import type { PlateProps } from "../types.js";
import MichiganSpecialty from "../internal/MichiganSpecialty.js";

export default function MichiganLionsPlate(props: PlateProps) {
  return <MichiganSpecialty {...props} footer="DETROIT LIONS" color="#006da8" width={373} size={32} start={326} end={860}>
    <path fill="#0874aa" d="M21 326L68 302L124 227L118 201L55 187L41 165L77 145L79 168L149 177L176 145L167 133L223 143L267 113L262 166L298 177L259 211L243 196L228 250L206 234L200 267L166 258L153 294L206 320L191 347L123 302L67 349L51 369L19 359L58 323Z" stroke="#a2b7c3" strokeWidth="6" />
    <path fill="none" d="M143 274Q105 242 90 261T55 232L25 257" stroke="#0070a3" strokeWidth="9" />
  </MichiganSpecialty>;
}
