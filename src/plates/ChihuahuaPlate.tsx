"use client";

import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function ChihuahuaPlate(props: PlateProps) {
  return <MexicoPassenger {...props} jurisdiction="Chihuahua" ink="#144570" markerInk="#7f2e49" top={130} bottom={337}>
    <path d="M207 95H489" stroke="#c12662" strokeWidth="21" /><path d="M509 95H795" stroke="#164a80" strokeWidth="21" />
    <rect x="245" y="382" width="525" height="36" rx="8" fill="#163675" />
    <Legend y={72} width={470} size={65} ink="#145689">CHIHUAHUA</Legend>
    <Legend y={408} width={427} size={22} ink="#fff">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
    <Seal x={74} y={420} ink="#998866" />
    <Seal x={912} y={422} ink="#2f7a86" />
  </MexicoPassenger>;
}
