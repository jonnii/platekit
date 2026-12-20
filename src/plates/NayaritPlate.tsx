"use client";

import type { PlateProps } from "../types.js";
import MexicoPassenger from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function NayaritPlate(props: PlateProps) {
  return <MexicoPassenger {...props} jurisdiction="Nayarit" ink="#08503c" markerInk="#988153">
    <path d="M17 58H983" stroke="#2da495" strokeWidth="39" />
    <rect x="364" y="23" width="278" height="98" fill="#fff" />
    {Array.from({length: 24},(_,i)=><path key={i} d="M0 42L-33 -5L0 -34L30 4Z" transform={`translate(${35+42*i} ${422+i*23%56}) rotate(${i*67})`} fill={["#cd6543","#dfac43","#61a89b","#bf5263"][i%4]} />)}
    <Legend y={92} width={223} size={74} ink="#46422c" font="script">Nayarit</Legend>
    <Legend y={390} width={352} size={22} ink="#60352d">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
  </MexicoPassenger>;
}
