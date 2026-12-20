"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function DelawareBlackPorcelainPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Delaware" field="#161515" rim="#494539"
    serial={{ ink: "#dce8ec", start: 66, end: 939, top: 168, bottom: 419, weight: 31, gap: [393,454], split: [2,3], separator: <path d="M425 264L444 293L425 321L406 293Z" fill="#dce8ec" /> }}>
    <Legend y={123} width={203} size={97} ink="#dce8ec" x={525} weight={500}>DEL</Legend>
  </SeriesPlate>;
}
