"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend, Stack } from "../internal/SeriesPlate.js";
import { Bloom } from "../internal/Wildlife.js";
import { Hills, Waves } from "../internal/Landscape.js";

export default function OregonPollinatorsPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Oregon" field={["#7abcd1", "#568857", "#9e4b35"]}
    serial={{ ink: "#fff", start: 328, end: 949, top: 156, bottom: 367, weight: 23 }} wells={[[41,382,139,83],[819,382,140,83]]}>
    <Hills y={243} ink="#4d8c62" />
    <Waves y={287} ink="#b64b2e" />
    <Bloom x={234} y={351} size={120} ink="#ed6727" />
    <Bloom x={819} y={375} size={114} ink="#e1741c" />
    <g transform="translate(74 138) rotate(-21)">
      <circle cx="14" cy="-20" r="55" fill="#d7ebe4" />
      <circle cx="101" cy="-21" r="55" fill="#e4efe9" />
      <rect x="-23" y="0" width="170" height="85" fill="#171b19" rx="39" />
      <rect x="46" y="0" width="43" height="85" fill="#f9b822" rx="0" />
    </g>
    <Legend y={96} width={347} size={94} ink="#fff" font="serif">Oregon</Legend>
    <Stack code="BZ" x={104} ink="#fff" size={91} />
    <Legend y={452} width={411} size={37} ink="#fff" font="sans">POLLINATOR PARADISE</Legend>
  </SeriesPlate>;
}
