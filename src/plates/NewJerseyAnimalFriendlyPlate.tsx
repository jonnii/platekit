"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend, Stack } from "../internal/SeriesPlate.js";

export default function NewJerseyAnimalFriendlyPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="New Jersey" field={["#e9ce91", "#e1d7c3"]}
    serial={{ ink: "#161414", start: 416, end: 937, top: 155, bottom: 364, weight: 26 }} wells={[[50,37,110,74],[836,37,110,74]]}>
    <rect x="39" y="138" width="198" height="303" fill="#f4e0b3" stroke="#725e4e" strokeWidth="5" />
    <path fill="#52443a" d="M58 333L76 244L51 256L70 172L126 149L192 167L231 253L199 245L219 357Z" />
    <path fill="#eee7d4" d="M129 160L158 198L181 246L152 317L99 321L104 224L132 193Z" />
    <path d="M87 315L109 249L134 287L190 281L219 253L222 365Q228 438 119 437Q25 428 87 315Z" fill="#c3924d" />
    <path d="M96 202H112V214H96ZM156 202H172V214H156ZM117 224H149L133 236ZM123 324H140V331H123ZM177 324H193V331H177Z" />
    {[794,896].map(x => <g key={x} transform={`translate(${x} 420)`}><ellipse rx="28" ry="20" /><circle cx="-30" cy="-30" r="10" /><circle cy="-39" r="11" /><circle cx="29" cy="-29" r="10" /></g>)}
    <Legend y={112} width={476} size={94} ink="#161414" font="serif">New Jersey</Legend>
    <Stack code="IM" ink="#1a1717" x={369} />
    <Legend y={454} width={431} size={52} ink="#161414">Animal Friendly</Legend>
  </SeriesPlate>;
}
