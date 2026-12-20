"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function VirginiaHorseEnthusiastPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Virginia" field="#f4f2eb"
    serial={{ ink: "#152a54", start: 70, end: 775, top: 165, bottom: 357, weight: 21 }} wells={[[53,65,98,30],[842,65,98,30]]}>
    <path fill="#803922" d="M857 410L811 373L851 279L829 205L859 118L884 169L927 120L930 189L971 260L952 458Z" />
    <path fill="none" d="M880 184L878 276L849 337M844 320L905 342L959 262" stroke="white" strokeWidth="11" />
    <circle cx="908" cy="235" r="9" fill="#191821" />
    <Legend y={112} width={475} size={94} ink="#153b83" font="serif">VIRGINIA</Legend>
    <Legend y={456} width={467} size={44} ink="#153b83" font="serif">HORSE ENTHUSIAST</Legend>
  </SeriesPlate>;
}
