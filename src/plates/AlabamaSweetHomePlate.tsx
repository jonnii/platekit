"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function AlabamaSweetHomePlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Alabama" field={["#c7b5a9", "#acb9d0", "#bac4d4", "#7f96b5", "#cbc6c5"]}
    serial={{ ink: "#191821", start: 61, end: 935, top: 119, bottom: 346, weight: 27, square: true }} wells={[[43,46,126,70],[834,46,126,70]]}>
    <path fill="#d9b381" d="M0 51Q182 60 269 93L230 97L337 126L175 120L248 152L0 129ZM726 65L1000 27V112L859 129L943 99L781 109L810 90Z" />
    <path fill="#8394ae" d="M0 232L156 174L207 194L303 176L356 221L416 232L518 209L591 212L658 185L785 184L873 142L937 176L1000 166V256L865 230L625 255L473 246L370 269L214 219Z" />
    <path fill="#d2c9bd" d="M14 237L171 248L295 238L415 257L602 238L779 261L972 241V330H14Z" />
    <path fill="#287aa7" d="M0 330L1000 327V404L899 397L635 392L562 376L360 377L87 396H0Z" />
    <path fill="#d3d3d8" d="M21 392Q385 345 626 378L1000 405V491H0Z" />
    <path fill="none" d="M183 348H406M593 346H831M78 363H317M485 382H783M200 399H420M685 416H844M124 446H574" stroke="#ecdfcd" strokeWidth="4" opacity=".55" />
    <path fill="#101f41" d="M0 380L76 403L88 415L173 426L219 450L267 500H0ZM1000 366L937 391L928 416L832 437L770 482L711 500H1000Z" />
    {[false,true].map(east => <g key={String(east)} transform={east ? "translate(1000) scale(-1 1)" : undefined} fill="#152440">
      {Array.from({length: 12}, (_, i) => <path key={i} transform={`translate(${24 + i * 14} ${410 + i * 4}) rotate(${(i * 13) % 44 - 22})`}
        d={`M-1 0L-4 -70L-9 -88L-3 -84L-1 -${94 + i % 4 * 10}L3 -73L1 0L17 -54L5 0Z`} />)}
    </g>)}
    <rect x="14" y="11" width="972" height="473" rx="31" fill="none" stroke="#c6c3be" strokeWidth="19" />
    <Legend y={82} width={346} size={55} ink="#152a54" font="sans">Sweet Home</Legend>
    <Legend y={463} width={395} size={110} ink="#152a54" font="script">Alabama</Legend>
  </SeriesPlate>;
}
