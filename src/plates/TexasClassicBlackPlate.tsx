"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Star } from "../internal/BaselinePlate.js";

export default function TexasClassicBlackPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Texas" field="#090a0b" rim="#e4e6e8"
    serial={{ ink: "#eaedf1", start: 87, end: 941, top: 155, bottom: 366, weight: 25 }}>
    <Star x={88} y={89} size={104} fill="#eaedf1" />
    <path d="M872 30H910V51L937 57V84L918 101L912 125L895 119L880 92L866 98L844 71H872Z" fill="#eaedf1" />
    <Legend y={125} width={489} size={123} ink="#eaedf1">TEXAS</Legend>
    <Legend y={451} width={512} size={58} ink="#eaedf1" font="condensed">THE LONE STAR STATE</Legend>
  </SeriesPlate>;
}
