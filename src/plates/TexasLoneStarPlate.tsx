"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Star } from "../internal/BaselinePlate.js";
import { Hills } from "../internal/Landscape.js";

export default function TexasLoneStarPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Texas" field={["#047cbe", "#fff", "#fff", "#faffff", "#e6ebf5"]}
    serial={{ ink: "#161617", start: 49, end: 957, top: 172, bottom: 366, weight: 24, gap: [392, 510], split: [3, 4], separator: <g transform="translate(407 203)">
      <path fill="#c62530" d="M0 32H31V0H54V20L89 28L98 49L68 62L65 88L47 78L31 56L18 61Z" />
      <rect x="30" y="0" width="13" height="59" fill="#19386c" rx="0" />
      <Star x={35} y={35} size={24} fill="#fff" />
    </g> }}>
    <path fill="#e33a25" d="M0 193L112 35L258 0L134 83L256 51L0 210Z" />
    <Star x={119} y={86} size={120} fill="white" />
    <Legend y={117} width={409} size={116} ink="white" font="serif" outline="#136399">TEXAS</Legend>
    <Hills y={464} ink="#152a54" />
    <rect y="416" width="1000" height="84" fill="#152a54" />
    <Legend y={460} width={441} size={54} ink="#fff" font="script">The Lone Star State</Legend>
  </SeriesPlate>;
}
