"use client";

import type { PlateProps } from "../types.js";
import MichiganSpecialty from "../internal/MichiganSpecialty.js";

export default function MichiganStateUniversityPlate(props: PlateProps) {
  return <MichiganSpecialty {...props} series="issued" footer="MICHIGAN STATE UNIVERSITY" color="#16352e" ink="#17377d">
    <g fill="#15342d">
      <path d="M40 399Q72 371 43 294C4 175 138 88 248 148L228 193C129 145 36 237 67 333Q75 383 40 399Z" />
      <path d="M86 324Q113 250 195 242Q232 242 246 291L266 343L244 338Q246 309 220 308Q202 308 193 318Q207 335 231 332L235 401L164 369L103 384Q112 357 99 327Z" />
      {Array.from({length: 9}, (_, i) =>
        <path key={i} transform={`rotate(${i*11} 177 305)`} d="M76 305L79 290L108 294L106 305Z" />)}
    </g>
  </MichiganSpecialty>;
}
