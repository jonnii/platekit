"use client";

import type { PlateProps } from "../types.js";
import MichiganSpecialty from "../internal/MichiganSpecialty.js";

export default function MichiganAgriculturalHeritagePlate(props: PlateProps) {
  return <MichiganSpecialty {...props} series="cause" footer="AGRICULTURAL HERITAGE" color="#20653a" width={501} size={35}>
    <path fill="#ffd326" d="M149 147Q204 98 253 148L199 165Z" />
    <g fill="none" stroke="#009452" strokeWidth="11">
      <path d="M41 142Q112 134 199 165M41 158Q113 150 177 174M41 176Q85 168 150 187M41 199Q77 193 110 200" />
      <path d="M41 245Q168 165 282 153M41 279Q172 192 282 169M41 323L110 263M41 372L109 304M245 212L282 192" />
    </g>
    <path fill="#21201e" stroke="#f4f4f4" strokeWidth="4"
      d="M96 293L117 231L153 191L218 207L256 222L285 293H198L184 240L156 205L129 240L111 293Z" />
    <path fill="#df1723" fillRule="evenodd" d="M113 340V290L130 239L156 210L182 244L196 294H280V340H180V300H135V340ZM142 247V265H168V247Z" />
    <path fill="#ececed" d="M213 340V205H252V340Z" />
    <path fill="#1c1b1a" d="M211 202Q213 168 232 166Q250 166 254 202ZM228 198H248Q247 174 233 171Z" fillRule="evenodd" />
    <path fill="none" stroke="#636261" strokeWidth="3" d="M216 215H236M216 230H236M216 245H236M216 260H236M216 275H236M216 290H236M216 305H236M216 320H236" />
    <path fill="none" stroke="#e9d67e" strokeWidth="4" d="M122 341Q109 357 151 358T164 386M183 346Q273 349 206 386" />
  </MichiganSpecialty>;
}
