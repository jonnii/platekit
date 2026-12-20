"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function VirginiaGreatSealPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Virginia" field="#fcfdfd"
    serial={{ ink: "#152f59", start: 51, end: 951, top: 162, bottom: 363, gap: [389,602], reserveGap: true }}
    wells={[[54,65,97,30],[845,65,97,30]]}>
    <Legend y={113} width={480} size={105} ink="#ba1424" font="serif">VIRGINIA</Legend>
    <g transform="translate(494 261)">
      <circle r="83" fill="#233d6d" />
      <circle r="73" fill="#f7d971" stroke="#d2b563" strokeWidth="5" strokeDasharray="4 4" />
      <g fill="#534c37">
        <circle cx="-9" cy="-44" r="9" />
        <path d="M-20 -32L1 -33L19 -12L11 -9L2 -19L8 8L-11 12L-25 36H-32L-17 3L-25 3Z
          M-34 -19L-15 -29V-21L-34 -10ZM-8 6L3 5L23 30L16 31ZM-37 29Q-9 21 27 35L44 25L51 32L34 45H-39Z" />
        <path d="M-35 -59V33M-30 47Q0 58 33 48" stroke="#534c37" strokeWidth="4" fill="none" />
      </g>
    </g>
  </SeriesPlate>;
}
