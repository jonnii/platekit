"use client";

import type { PlateProps } from "../types.js";
import MexicoPassenger, { Flower } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function OaxacaPlate(props: PlateProps) {
  return <MexicoPassenger {...props} jurisdiction="Oaxaca" marker="T" ink="#111a22" markerInk="#cf3345" top={131} bottom={331}>
    <path d="M0 109H1000" stroke="#ab3883" strokeWidth="11" />
    {Array.from({length: 14},(_,i) => <g key={i} transform={`translate(${36+i*73} ${423-i%4*9})`}>
      <path d="M0 31V-9L-21 -32M0 3L20 -14" stroke="#448e6b" strokeWidth="5" fill="none" />
      <circle cy="-26" r="15" fill={["#cb3d8e","#eb9456","#58a2a2","#90569c"][i%4]} />
    </g>)}
    <path d="M3 443Q147 401 268 449T515 442T749 444T1000 438V500H0Z" fill="#2184a3" /><Flower x={385} y={59} ink="#d45998" />
    <Legend y={77} width={193} size={48} ink="#9b1737" x={555}>OAXACA</Legend>
    <Legend y={412} width={326} size={22} ink="#153b63">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
  </MexicoPassenger>;
}
