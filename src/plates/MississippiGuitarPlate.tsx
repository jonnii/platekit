"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function MississippiGuitarPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Mississippi" field="#eaeced"
    serial={{ ink: "#181938", start: 42, end: 956, top: 165, bottom: 352, weight: 24, gap: [441, 557], reserveGap: true }} wells={[[280,391,440,76],[844,377,116,91]]}>
    <path fill="#d2dfe8" d="M500 282L5 0H64Z" />
    <path fill="#d2dfe8" d="M500 282L160 0H219Z" />
    <path fill="#d2dfe8" d="M500 282L315 0H374Z" />
    <path fill="#d2dfe8" d="M500 282L470 0H529Z" />
    <path fill="#d2dfe8" d="M500 282L625 0H684Z" />
    <path fill="#d2dfe8" d="M500 282L780 0H839Z" />
    <path fill="#d2dfe8" d="M500 282L935 0H994Z" />
    <rect x="477" y="92" width="46" height="183" fill="#88b5d5" rx="0" />
    <circle cx="500" cy="305" r="95" fill="#88b5d5" />
    <circle cx="500" cy="303" r="54" fill="#daae50" />
    <circle cx="500" cy="303" r="40" fill="#88b5d5" />
    <Legend y={91} width={463} size={76} ink="#122d62" font="serif">MISSISSIPPI</Legend>
    <path fill="none" d="M433 74C437 150 498 103 479 87C465 75 445 90 461 104M566 74C566 150 499 103 518 87C533 75 553 90 539 104" stroke="#15346c" strokeWidth="5" />
  </SeriesPlate>;
}
