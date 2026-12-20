"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function NebraskaSowerPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Nebraska" field="#f5f4f3"
    serial={{ ink: "#191821", start: 102, end: 904, top: 158, bottom: 362, weight: 24, gap: [416, 570], reserveGap: true }} wells={[[835,33,115,78]]}>
    <rect x="0" y="0" width="1000" height="114" fill="#10224a" rx="0" />
    <Legend y={94} width={512} size={88} ink="#ffcd44" font="sans">NEBRASKA</Legend>
    <circle cx="502" cy="159" r="23" fill="#cfccc5" />
    <path fill="#d3d0ca" d="M504 180L474 220L431 178L420 149L404 173L464 263L488 302L469 438L503 438L523 335L543 432L564 428L555 289L573 258Z" />
    <Legend y={453} width={134} size={53} ink="#152a54" x={362}>1867</Legend>
    <Legend y={453} width={134} size={53} ink="#152a54" x={650}>2017</Legend>
  </SeriesPlate>;
}
