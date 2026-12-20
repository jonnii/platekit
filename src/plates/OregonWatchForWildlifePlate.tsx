"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend, Stack } from "../internal/SeriesPlate.js";
import { Elk } from "../internal/Wildlife.js";

export default function OregonWatchForWildlifePlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Oregon" field={["#e9e8e8", "#f0dfcb", "#378498"]}
    serial={{ ink: "#152a54", start: 328, end: 949, top: 156, bottom: 367, weight: 23 }} wells={[[41,382,139,83],[819,382,140,83]]}>
    <path fill="#657da7" d="M290 319L680 104L717 120L826 77L980 224L1000 338Z" />
    <path fill="#fff" d="M572 180L690 103L727 122L823 79L900 147L793 123L731 165L700 136Z" />
    <Elk x={61} y={66} size={209} ink="#946b4e" />
    <rect x="234" y="398" width="518" height="68" fill="#152a54" rx="0" />
    <Legend y={96} width={347} size={94} ink="#152a54" font="serif">Oregon</Legend>
    <Stack code="WW" x={104} ink="#152a54" size={91} />
    <Legend y={452} width={411} size={37} ink="#fff" font="sans">WATCH FOR WILDLIFE</Legend>
  </SeriesPlate>;
}
