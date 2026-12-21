"use client";

import type { PlateProps } from "../types.js";
import MichiganSpecialty from "../internal/MichiganSpecialty.js";

export default function MichiganWildlifeHabitatPlate(props: PlateProps) {
  return <MichiganSpecialty {...props} series="cause" footer="Conserve Wildlife Habitat" color="#47464e" width={484}>
    <g stroke="#426034" strokeWidth="5">
      <path d="M49 168L93 251Q138 283 128 362M204 399L210 306" />
      <path fill="none" d="M35 219L71 228L58 179M37 197L56 204L48 163M55 247L85 254L84 204M61 269L102 278L116 237
        M182 331L202 344L238 318M173 353L190 366L251 340M171 371L181 392L233 380M194 308L211 327L225 296" />
    </g>
    <path fill="#55585b" d="M47 277L170 377L204 404L164 405L127 365L47 305Z" />
    <path d="M119 304L83 406L107 406L144 321Z" fill="#656868" />
    <path fill="#ffdf2b" d="M111 309Q129 246 144 205Q157 181 195 201L189 232Q226 275 145 345L119 343Z" />
    <path d="M96 309L131 222Q140 180 205 202L167 220L154 248L150 283L119 331Z" fill="#888d90" />
    <path d="M172 219L182 202L216 210ZM109 313L141 241L147 272L120 319Z" fill="#383f47" />
    <path d="M160 203L185 200M118 268L140 285M112 279L132 300" stroke="#fff" strokeWidth="4" />
    <circle cx="166" cy="211" r="5" />
  </MichiganSpecialty>;
}
