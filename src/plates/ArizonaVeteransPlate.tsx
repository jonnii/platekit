"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Flag } from "../internal/Landscape.js";

export default function ArizonaVeteransPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Arizona" field="#fffafa"
    serial={{ ink: "#1b1e5a", start: 282, end: 973, top: 143, bottom: 368, weight: 27 }} wells={[[839,26,130,98]]}>
    <g transform="translate(48 155) skewX(13) scale(.19 .29)"><Flag /><rect width="12" height="700" fill="#f5c039" /></g>
    <path d="M30 408H231M806 408H979" stroke="#ac3025" strokeWidth="15" />
    <path d="M30 431H231M806 431H979" stroke="#1d2d70" strokeWidth="15" />
    <Legend y={86} width={485} size={77} ink="#23367f">ARIZONA</Legend>
    <Legend y={436} width={536} size={61} ink="#af3024">VETERAN</Legend>
  </SeriesPlate>;
}
