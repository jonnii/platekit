"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function QuebecPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Québec" field="#fff" rim="#080760"
    serial={{ ink: "#080760", start: 43, end: 958, top: 131, bottom: 364, weight: 31, gap: [461, 562], reserveGap: true }} wells={[[42,39,134,78],[824,39,134,78],[42,383,134,78],[824,383,134,78]]}>
    <rect x="306" y="34" width="89" height="86" fill="#080760" />
    <path fill="white" d="M351 112L343 97H333L342 91Q332 76 330 90Q314 78 328 71L346 87Q335 62 351 44Q368 62 356 87L373 71Q389 78 372 90Q369 76 360 91L369 97H359Z" />
    <Legend y={112} width={309} size={79} ink="#080760" x={558}>Québec</Legend>
    <Legend y={441} width={439} size={53} ink="#080760">Je me souviens</Legend>
  </SeriesPlate>;
}
