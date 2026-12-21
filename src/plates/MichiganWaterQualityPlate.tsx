"use client";

import type { PlateProps } from "../types.js";
import MichiganSpecialty from "../internal/MichiganSpecialty.js";

export default function MichiganWaterQualityPlate(props: PlateProps) {
  return <MichiganSpecialty {...props} series="cause" footer="Protecting Our Waters" color="#152a54" width={410} size={35}>
    <circle cx="255" cy="153" r="19" fill="#ed5222" />
    <path fill="#354e98" d="M40 168Q99 143 139 153Q116 173 138 175C157 178 177 158 214 174Q183 192 209 197C230 201 256 181 284 205V394H40Z" />
    <path fill="none" stroke="#cbd9ec" strokeWidth="3" d="M57 208Q68 212 81 208T103 211M243 236L271 231M88 340L115 335M238 312Q253 310 273 315" />
    <path fill="#e71926" d="M67 358L126 351L145 189Q160 276 162 346L177 343Q203 302 155 181Q235 214 252 269Q263 315 214 341L278 335Q257 371 219 372C175 374 178 363 146 375Q117 386 67 358Z" />
    <path fill="#f17b53" d="M80 254L156 261L132 266ZM62 281L107 282L120 288L72 287ZM213 211L257 205L236 213Z" />
    <path fill="#fafafa" d="M119 389Q137 379 173 370L159 391L161 381Z" />
  </MichiganSpecialty>;
}
