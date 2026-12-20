"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function NevadaGoldenKnightsPlate(props: PlateProps) {
  const id = useId();
  const metal = `${id}-metal`;
  const sheen = `${id}-sheen`;
  const gold = "#c9aa59";
  return (
    <SeriesPlate {...props} jurisdiction="Nevada" field="#1b1d1d"
      serial={{ ink: "#f4f5f0", start: 439, end: 960, top: 144, bottom: 394, weight: 36 }} wells={[[835,42,125,84]]}>
      <defs><linearGradient id={metal} x1="0" y1="0" x2="1" y2=".24">
          <stop stopColor="#4e4e4a" /><stop offset=".25" stopColor="#241f21" /><stop offset=".46" stopColor="#1d1d1d" /><stop offset=".73" stopColor="#323335" /><stop offset="1" stopColor="#505659" />
      </linearGradient><radialGradient id={sheen} cx=".08" cy=".79" r=".34">
        <stop stopColor="#a7a89e" stopOpacity=".46" /><stop offset="1" stopColor="#a7a89e" stopOpacity="0" />
      </radialGradient></defs>
      <rect x="15" y="20" width="970" height="465" rx="12" fill={`url(#${metal})`} stroke="#b3b1a6" strokeWidth="9" />
      <rect x="23" y="28" width="952" height="453" rx="11" fill={`url(#${sheen})`} />
      <g aria-label="Golden Knights helmet" transform="translate(5 6)">
        <path d="M71 146H273V344C248 376 213 402 172 421C129 402 94 377 71 344Z" fill="#202123" stroke="#eee0cb" strokeWidth="6" />
        <path d="M75 149H269V342C243 373 210 398 172 416C134 398 100 375 75 342Z" fill="none" stroke="#ca9d5a" strokeWidth="6" />
        <path d="M172 130L185 148C219 160 235 183 241 221L242 334Q219 356 181 381L198 330L225 253L225 245L183 269L173 319H168L155 270L115 245L125 278L161 380Q128 367 103 339V239Q99 184 145 151Z" fill={gold} stroke="#efe0ad" strokeWidth="2.5" />
        <path d="M173 136L184 149C216 158 231 184 233 218L183 241L172 278Z" fill="#393638" />
        <path d="M171 137L160 246L120 225L151 236L166 245L165 270Z" fill="#8e713e" />
        <path d="M109 252L135 337L158 375Q133 367 106 339Z" fill="#cd9952" />
        <path d="M231 251L231 329L190 367Q205 341 231 251Z" fill="#714f36" />
        <path d="M171 165L170 272" fill="none" stroke="#f3e2a1" strokeWidth="3" />
      </g>
      {[292, 726].map(x => <g key={x} transform={`translate(${x} 438)`}>
        <path d="M0 -29L3 -6L19 -16L8 -2L26 2L6 5L14 20L2 9L-3 29L-6 8L-23 19L-12 3L-26 -2L-7 -6L-15 -22L-3 -10Z" fill="#dec485" />
        <circle r="6" fill="#ac303a" /><circle r="2.5" fill="#fff3d0" />
      </g>)}
      <Legend x={505} y={101} width={462} size={104} ink="#e6c467" font="serif">NEVADA</Legend>
      <Legend x={374} y={266} width={83} size={115} ink="#f8f7f2">G</Legend>
      <Legend x={374} y={383} width={83} size={115} ink="#f8f7f2">K</Legend>
      <Legend y={459} width={305} size={51} ink="#e6c467" font="condensed">VEGAS BORN</Legend>
    </SeriesPlate>
  );
}
