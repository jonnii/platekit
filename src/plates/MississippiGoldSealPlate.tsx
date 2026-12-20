"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Star } from "../internal/BaselinePlate.js";

export default function MississippiGoldSealPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Mississippi" field={["#aa9550", "#d5c795", "#b6a665"]}
    serial={{ ink: "#181938", start: 42, end: 956, top: 165, bottom: 352, weight: 24, gap: [483, 517], reserveGap: true }} wells={[[280,391,440,76],[844,377,116,91]]}>
    <circle cx="500" cy="262" r="106" fill="#a4a2ad" />
    <circle cx="500" cy="262" r="98" fill="#dbcc99" />
    <circle cx="500" cy="262" r="89" stroke="#a4a2ad" strokeDasharray="4 5" strokeWidth="8" fill="none" />
    <Star x={500} y={262} size={106} fill="#a4a2ad" />
    <Legend y={91} width={463} size={76} ink="#122d62" font="serif">MISSISSIPPI</Legend>
    <path fill="none" d="M433 74C437 150 498 103 479 87C465 75 445 90 461 104M566 74C566 150 499 103 518 87C533 75 553 90 539 104" stroke="#15346c" strokeWidth="5" />
  </SeriesPlate>;
}
