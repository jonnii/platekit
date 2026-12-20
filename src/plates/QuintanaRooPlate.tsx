"use client";

import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function QuintanaRooPlate(props: PlateProps) {
  return <MexicoPassenger {...props} jurisdiction="Quintana Roo" ink="#57170f" markerInk="#72243a" top={147} bottom={354}>
    <path d="M0 123H768L826 50H1000M0 376H1000" stroke="#782039" strokeWidth="12" fill="none" />
    <path d="M0 376H241L191 500H0Z" fill="#7f2443" />
    <path d="M255 414H891" stroke="#89999e" strokeWidth="24" strokeDasharray="4 6" />
    <Legend y={78} width={363} size={59} ink="#72243a">QUINTANA ROO</Legend>
    <Legend y={450} width={394} size={22} ink="#554645">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
    <Seal x={77} y={437} ink="#c0b3a8" />
  </MexicoPassenger>;
}
