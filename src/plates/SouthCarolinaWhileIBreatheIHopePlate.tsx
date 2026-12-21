"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function SouthCarolinaWhileIBreatheIHopePlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="South Carolina" field={"#eeedec"}
    serial={{ ink: "#263342", start: 55, end: 943, top: 146, bottom: 359, weight: 34, reserveGap: true, gap: [383, 612] }} wells={[[833,390,122,84]]}>
    <rect x="24" y="22" width="947" height="81" fill="#152c55" />
    <rect x="24" y="84" width="947" height="22" fill="#324e7b" />
    <path fill="#aab5cd" d="M24 106H971V119L673 110L556 123L375 115L22 123Z" />
    <path fill="#26365d" d="M28 375H974V451Q974 478 949 478H55Q28 478 28 450Z" />
    <path fill="#344466" d="M498 378L500 232L517 222L513 379Z" />
    <g transform="translate(505 220)" fill="#344466">
      {Array.from({length:16}, (_,i) => <path key={i} transform={`rotate(${i * 22.5}) scale(1 ${.79+(i%3)*.12})`}
        d="M0 8Q-11 -22 -24 -42L-20 -43L-30 -54L-22 -51L-31 -65L-20 -60L-23 -68L-15 -60L-16 -70Q6 -53 1 -29L10 -36L7 -18L12 -24L4 5Z" />)}
    </g>
    <rect x="14" y="13" width="972" height="474" rx="31" fill="none" stroke="#e7e3e0" strokeWidth="19" />
    <path fill="#b79876" d="M439 139A26 26 0 1 0 468 111A22 22 0 0 1 439 139Z" />
    <Legend y={89} width={459} size={55} ink="#fff" font="script">While I Breathe, I Hope</Legend>
    <Legend y={451} width={514} size={79} ink="#fff" font="condensed">SOUTH CAROLINA</Legend>
  </SeriesPlate>;
}
