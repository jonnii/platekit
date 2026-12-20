"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Pine } from "../internal/BaselinePlate.js";

export default function ColoradoAnniversaryUnder13Plate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Colorado" field={["#166481", "#88ae9e", "#ffdfae", "#d5a057"]}
    serial={{ ink: "#fff", start: 99, end: 899, top: 145, bottom: 351, weight: 24, gap: [433,555],
      separator: <rect x="483" y="235" width="35" height="22" fill="#fff" /> }}>
    <path fill="#f6e1bd" d="M0 183L165 139L247 151L367 129L465 123L511 142L567 137L787 179L915 168L1000 204V353H0Z" />
    <path fill="#745746" d="M0 204L147 217L190 171L258 189L314 158L418 181L515 177L635 197L717 178L1000 215V500H0Z" />
    <path fill="#b24924" d="M0 330L121 226L171 211L220 178L248 208L308 181L362 211L421 299L482 344L770 307L863 256L1000 208V500H0Z" />
    <path fill="#e08345" d="M0 363L208 199L109 331L224 274L303 190L261 293L368 324L497 313L562 282L470 361L12 426Z" />
    <path fill="#343329" d="M0 202Q107 217 182 324L326 332L417 362L519 323L696 306L780 321L1000 273V500H0Z" />
    {Array.from({ length: 30 }, (_, i) => <Pine key={i} x={i*34} y={i*41%36 + (i<3 ? 90+i*52 : 316-i*1.8)}
      size={i<3 ? 255-i*45 : 40+i*7%40} fill="#353729" />)}
    <path d="M34 383Q232 366 326 431M578 382Q696 350 786 385T987 344M718 411L853 375" fill="none" strokeWidth="20" stroke="#726136" />
    <path fill="#cc5e22" d="M258 500Q307 436 389 416T529 321L598 308Q543 372 502 399T479 500Z" />
    <Legend y={97} width={439} size={70} ink="#fff" outline="#393f4b">COLORADO</Legend>
    <Legend y={455} width={411} size={32} weight={500} ink="#fff1d7" font="serif">Sesquicentennial 1876-2026</Legend>
  </SeriesPlate>;
}
