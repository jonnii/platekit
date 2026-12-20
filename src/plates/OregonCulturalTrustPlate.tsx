"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend, Stack } from "../internal/SeriesPlate.js";

export default function OregonCulturalTrustPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Oregon" field={["#3c6888", "#342e42", "#833520"]}
    serial={{ ink: "#fff", start: 308, end: 944, top: 136, bottom: 356, weight: 25 }} wells={[[42,393,121,76],[841,393,120,76]]}>
    <path d="M0 0H524L0 283Z" fill="#db8d79" />
    <path d="M0 337Q216 141 552 119L0 499Z" fill="#cd8a48" />
    {Array.from({length: 32},(_,i) => <g key={i} transform={`translate(${i*191%1024} ${i*83%491}) rotate(${i*23})`} stroke="#fff3b3" opacity=".26" strokeWidth="4" fill="none">
      <circle r="45" /><path d="M0 0Q21 -37 23 2T-22 37L-68 -2L-6 -65L60 -16Z" />
    </g>)}
    <path d="M0 145Q337 264 582 40L403 224L216 207L0 354Z" fill="#efa668" opacity=".35" />
    <path d="M580 149L709 54L776 132L878 37L1000 212L835 154L655 239Z" fill="#092142" />
    <Stack x={111} code="CU" ink="white" />
    <Legend y={94} width={364} size={91} ink="#fff" font="serif">Oregon</Legend>
    <Legend y={453} width={388} size={28} ink="#e6b42e">OREGON CULTURAL TRUST</Legend>
  </SeriesPlate>;
}
