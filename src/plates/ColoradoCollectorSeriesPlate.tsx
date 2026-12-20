"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Rockies } from "../internal/ColoradoRange.js";

export default function ColoradoCollectorSeriesPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Colorado" field={["#aac3e0", "#07358f", "#082377", "#082377", "#082377", "#082377"]}
    serial={{ ink: "#08090f", start: 61, end: 953, top: 181, bottom: 369, weight: 28, gap: [393,617], reserveGap: true }}>
    <Rockies />
    <Legend y={99} width={462} size={72} ink="white" outline="#253554">COLORADO</Legend>
    <path fill="#12397b" d="M0 459H1000V500H0Z" />
    <path stroke="#e8c948" strokeWidth="9" d="M0 456H1000" />
    <g transform="translate(415 225)" stroke="#101223" strokeWidth="5">
      <path d="M3 49L8 13Q57 -2 111 12L123 45L163 50L181 82L102 93L3 70Z" fill="#292e40" />
      <path d="M15 25L39 21V42H14ZM47 22H73V43H47ZM82 20H107L115 46H82Z" fill="#b5c4cc" />
      <path d="M149 57L168 61V83L150 82Z" fill="#bca573" />
      {[23,105,157].map(x => <circle key={x} cx={x} cy={72+x/8} r="18" fill="#16151a" stroke="#555567" />)}
      <path d="M0 66Q18 28 48 74L74 80Q100 49 143 83" fill="none" strokeWidth="11" />
    </g>
    <Legend y={437} width={528} size={50} font="condensed" ink="#14141a">COLLECTOR VEHICLE</Legend>
  </SeriesPlate>;
}
