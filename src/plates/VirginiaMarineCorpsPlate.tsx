"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function VirginiaMarineCorpsPlate(props: PlateProps) {
  const id = useId();
  return <SeriesPlate {...props} jurisdiction="Virginia" field={["#f9faf7", "#f7f8f4", "#f2f3eb"]}
    serial={{ ink: "#121f61", start: 212, end: 946, top: 130, bottom: 352, weight: 22 }} wells={[[53,65,98,30],[842,65,98,30]]}>
    <defs>
      <linearGradient id={`${id}-metal`} x2=".73" y2="1"><stop stopColor="#9a603a" /><stop offset=".46" stopColor="#da9039" /><stop offset=".76" stopColor="#ffce62" /><stop offset="1" stopColor="#a4683e" /></linearGradient>
    </defs>
    <g stroke="#9e6d45" strokeLinejoin="round">
      <path fill={`url(#${id}-metal)`} strokeWidth="4" d="M49 221L61 233L51 257Q43 285 67 294Q88 307 108 284L144 230 135 220 143 207 153 216 161 206 172 214 164 226 179 239 169 254 150 240 127 281Q111 326 79 319Q30 310 22 277Q22 254 40 236Z" />
      <path fill="none" strokeWidth="4" d="M44 234Q67 236 65 251Q58 268 77 281Q100 299 115 302Q132 304 138 287" />
      <circle cx="109" cy="254" r="45" fill="#eceddf" stroke="#7f7e67" strokeWidth="5" />
      <path stroke="#8b8772" fill="none" strokeWidth="2.5" d="M67 241H151M65 251H154M66 262H153M71 274H148M82 285H139M94 213Q71 257 100 295M124 213Q146 256 126 293" />
      <path fill="#dbab52" strokeWidth="1.6" d="M84 217L97 212 110 224 104 235 95 233 90 243 79 238Z M120 254L136 251 146 263 136 274 135 286 126 284Z" />
      <path fill={`url(#${id}-metal)`} strokeWidth="4" d="M35 184Q63 172 82 163L96 164 93 154 111 150 129 157 126 166 140 163Q155 171 188 181Q177 191 155 191L127 184 122 197 109 213 98 208 97 194 88 186Q60 196 35 184Z" />
      <path fill="none" strokeWidth="3" d="M91 154L83 145Q113 143 141 146M85 169L59 184M92 175L73 189M133 172L161 186M144 168L173 182" />
    </g>
    <Legend y={93} width={501} size={101} ink="#172662" font="serif">VIRGINIA</Legend>
    <Legend y={453} width={496} size={72} ink="#8d3f3d" font="serif">SEMPER FIDELIS</Legend>
    <rect x="11" y="10" width="978" height="478" rx="24" fill="none" stroke="#e7e8e0" strokeWidth="8" />
  </SeriesPlate>;
}
