"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function WashingtonUniversityPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Washington" field={["#482e7f", "#39216b", "#281254"]}
    serial={{ ink: "#f8f4ee", start: 343, end: 960, top: 178, bottom: 406, weight: 22, square: true }}
    wells={[[674,68,113,79],[787,68,113,79]]}>
    <path d="M41 173H148V214H130L150 299L179 173H220L246 298L266 214H248V173H325V214H307L265 378
      H205L185 286L165 378H105L58 214H41Z" fill="#a39166" stroke="#f7f4eb" strokeWidth="8"
      strokeLinejoin="miter" />
    <Legend y={134} width={524} size={74} ink="#faf6f0" x={328}>WASHINGTON</Legend>
    <Legend y={453} width={503} size={32} ink="#b8a184" font="serif" weight={500}>UNIVERSITY of WASHINGTON</Legend>
  </SeriesPlate>;
}
