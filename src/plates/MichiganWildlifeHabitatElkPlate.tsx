"use client";

import type { PlateProps } from "../types.js";
import MichiganSpecialty from "../internal/MichiganSpecialty.js";

export default function MichiganWildlifeHabitatElkPlate(props: PlateProps) {
  return <MichiganSpecialty {...props} footer="Conserve Wildlife Habitat" color="#222" width={430} start={333} end={891} ink="#123674">
    <path d="M24 209H257V419H24Z" fill="#e9b954" />
    <path d="M24 398Q43 332 118 316L168 260L231 253L250 274L229 298L198 308L194 351L162 418H24Z" fill="#3d302c" />
    <path d="M98 313L59 266L121 278L139 306L165 283L171 332L188 313L179 368L154 419H74L99 355L78 365Z" fill="#211f20" />
    <g stroke="#362927" strokeWidth="8" fill="none" strokeLinecap="round">
      <path d="M162 282Q106 250 76 134M114 226Q76 220 39 161M137 252Q70 258 26 234M161 264Q150 177 116 161M163 274Q187 194 163 165M161 272Q218 218 216 177" />
    </g>
    <circle cx="189" cy="270" r="5" fill="#caa679" />
    <ellipse cx="235" cy="268" rx="16" ry="8" />
  </MichiganSpecialty>;
}
