"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Star } from "../internal/BaselinePlate.js";

export default function TexasClassicBlackSilverPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Texas" field="#090a0b" rim="#e4e6e8"
    serial={{ ink: "#b4b4b6", start: 87, end: 941, top: 155, bottom: 366, weight: 25 }}>
    <Star x={88} y={89} size={104} fill="#b4b4b6" />
    <path d="M872 30H910V51L937 57V84L918 101L912 125L895 119L880 92L866 98L844 71H872Z" fill="#b4b4b6" />
    <Legend y={125} width={489} size={123} ink="#b4b4b6">TEXAS</Legend>
    <Legend y={451} width={512} size={58} ink="#b4b4b6" font="condensed">THE LONE STAR STATE</Legend>
  </SeriesPlate>;
}
