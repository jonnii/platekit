"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function UtahGreatestSnowPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Utah" field="#e9ecf5"
    serial={{ ink: "#152a54", start: 61, end: 925, top: 161, bottom: 363, weight: 24, gap: [398, 601], reserveGap: true }} wells={[[43,46,126,70],[834,46,126,70]]}>
    <rect x="0" y="0" width="1000" height="137" fill="#8c4217" rx="0" />
    <path fill="#bec8db" d="M48 348L264 204L467 138L531 165L616 154L775 242L903 212L1000 334L597 314L518 390L389 330L155 408Z" />
    <path fill="#f7f8fd" d="M302 201L467 138L394 266L479 209L520 227L641 167L579 267L674 242L566 313L478 275L381 312Z" />
    <Legend y={89} width={279} size={78} ink="#fff" font="serif">UTAH</Legend>
    <Legend y={454} width={505} size={33} ink="#152a54" font="sans">GREATEST SNOW ON EARTH</Legend>
  </SeriesPlate>;
}
