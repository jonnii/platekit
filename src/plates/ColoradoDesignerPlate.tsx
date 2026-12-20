"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Pine } from "../internal/BaselinePlate.js";

export default function ColoradoDesignerPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Colorado" field={["#2a618b", "#c2d8ea", "#3a965e", "#94c3a9", "#a8cfb6", "#b0c8b5"]}
    serial={{ ink: "#09090b", start: 70, end: 939, top: 168, bottom: 354, weight: 26, gap: [424,575],
      separator: <rect x="488" y="250" width="31" height="36" fill="#09090b" /> }}>
    <path fill="#24214b" d="M0 69L117 49L140 33L199 60L259 42L317 63L406 36L494 62L629 37L694 52L716 43L795 77L849 47L1000 72V138H0Z" />
    <path fill="#e8e8fb" d="M78 60L141 33L174 47L133 43L111 60ZM234 52L259 42L289 57L255 47L246 59ZM357 59L406 36L447 56L411 46L402 54L396 45ZM577 56L629 37L700 55L632 46L602 57L612 46ZM791 76L848 47L894 62L846 54L854 71L828 59Z" />
    <path fill="#1a5a44" d="M0 98Q117 68 247 92T467 90T681 89T1000 89V145H0Z" />
    {Array.from({length: 68}, (_,i) => <Pine key={i} x={i*15} y={87+i*23%25} size={32+i*17%20} fill="#0c2a24" />)}
    <circle cx="137" cy="98" r="18" fill="#fdc641" />
    <path d="M158 84A26 26 0 1 0 158 113" fill="none" stroke="#991923" strokeWidth="18" />
    <Legend y={470} width={472} size={72} ink="#708ed2" outline="#20345d">COLORADO</Legend>
  </SeriesPlate>;
}
