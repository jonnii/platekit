"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import MichiganSpecialty from "../internal/MichiganSpecialty.js";

export default function MichiganWildlifeHabitatElkPlate(props: PlateProps) {
  const sky = useId();
  return <MichiganSpecialty {...props} series="elk" footer="Conserve Wildlife Habitat" color="#222" width={430} ink="#123674">
    <defs>
      <linearGradient id={sky} x1=".2" y1="0" x2=".9" y2="1">
        <stop stopColor="#eee6d6" /><stop offset=".55" stopColor="#d7b06b" /><stop offset="1" stopColor="#d39528" />
      </linearGradient>
    </defs>
    <path d="M15 150H257V420H15Z" fill={`url(#${sky})`} />
    <path d="M15 319L62 301L82 311L105 293L133 304L161 298L176 312L223 286L257 294V328H15Z" fill="#815735" opacity=".55" />
    <path d="M15 395Q45 339 99 334L155 254L188 241L238 251L250 276L231 288L209 306L196 308L177 371L147 420H15Z" fill="#3d302c" />
    <path d="M98 313L59 266L121 278L139 306L165 283L171 332L188 313L179 368L154 419H74L99 355L78 365Z" fill="#211f20" />
    <g stroke="#362927" strokeWidth="8" fill="none" strokeLinecap="round">
      <path d="M162 282Q106 250 76 134M114 226Q76 220 39 161M137 252Q70 258 26 234M161 264Q150 177 116 161M163 274Q187 194 163 165M161 272Q218 218 216 177" />
    </g>
    <path fill="none" stroke="#9d8b74" strokeWidth="3" d="M117 233Q81 210 60 143M111 230L101 194M163 270Q182 219 172 186M97 277L39 254" />
    <path fill="#624933" d="M166 264L185 246L226 254L200 258L177 278L155 312L177 297L165 326L169 339L153 356Z" />
    <circle cx="189" cy="270" r="5" fill="#caa679" />
    <ellipse cx="235" cy="268" rx="16" ry="8" />
  </MichiganSpecialty>;
}
