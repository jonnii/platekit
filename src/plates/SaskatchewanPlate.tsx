"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function SaskatchewanPlate(props: PlateProps) {
  const sheet = useId();
  return <SeriesPlate {...props} jurisdiction="Saskatchewan" rim="transparent" field="#dbd3ce"
    serial={{ ink: "#0c5e51", start: 40, end: 960, top: 153, bottom: 359, weight: 24, gap: [403, 589], reserveGap: true }} wells={[[468,342,74,55],[831,377,126,89]]}>
    <defs>
      <linearGradient id={sheet} x1="0" y1="0.3" x2="1" y2="0.70">
        <stop offset="0.00" stopColor="#dbd3ce" />
        <stop offset="0.50" stopColor="#c3b9b1" />
        <stop offset="1.00" stopColor="#ac9f91" />
      </linearGradient>
    </defs>
    <rect width="1000" height="500" fill={`url(#${sheet})`} />
    <rect x="16" y="18" width="968" height="464" rx="25" fill="none" stroke="#75544a" strokeOpacity="0.25" strokeWidth="6" />
    {[465, 497, 529].map((x, i) =>
      <g key={x} transform={`translate(${x} ${i === 1 ? 131 : 151}) rotate(${(i - 1) * 5})`} fill="#996f32">
        <path d="M0 -12Q9 10 0 20Q-9 10 0 -12ZM-2 15H2V168H-2Z" />
        {[0, 1, 2, 3, 4].map(row =>
          <path key={row} transform={`translate(0 ${row * 15})`} d="M0 37Q-17 29 -13 4Q-11 16 -5 19L0 28L6 14L12 1Q15 25 0 37Z" />)}
        <path d="M0 164Q-19 139 -13 92L0 153L12 80Q15 127 0 164Z" />
      </g>)}
    <Legend y={109} width={568} size={91} ink="#0c5e51" font="serif" weight={500}>Saskatchewan</Legend>
    <Legend y={451} width={489} size={61} ink="#0c5e51" font="script">Land of Living Skies</Legend>
  </SeriesPlate>;
}
