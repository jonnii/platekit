"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate from "../internal/SeriesPlate.js";

export default function CaliforniaBlockPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="California" field={["#d8d8d8", "#c5c4c7", "#c0bec0", "#bcbcbf", "#a7a6a7"]}
    serial={{ ink: "#15214f", start: 66, end: 943, top: 179, bottom: 397, weight: 24 }} wells={[[43,46,126,70],[834,46,126,70]]}>
    <rect x="22" y="21" width="956" height="458" rx="25" fill="none" stroke="#eeedef" strokeWidth="5" />
    <text x="500" y="124" textLength="493" lengthAdjust="spacingAndGlyphs" textAnchor="middle"
      fill="#b21e1b" fontSize="80" fontWeight="500" fontFamily="var(--font-plate-ny, sans-serif)" letterSpacing="14">CALIFORNIA</text>
  </SeriesPlate>;
}
