"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Star } from "../internal/BaselinePlate.js";

export default function TexasBlackWhitePremiumPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Texas" field="#dde1e6" rim="#e4e6e8"
    serial={{ ink: "#e0e4eb", start: 203, end: 941, top: 155, bottom: 366, weight: 25 }}>
    <rect x="158" y="24" width="816" height="452" rx="30" fill="#060607" />
    <Star x={88} y={250} size={104} fill="#3b3c41" />
    <path d="M872 30H910V51L937 57V84L918 101L912 125L895 119L880 92L866 98L844 71H872Z" fill="#e0e4eb" />
    <Legend y={101} width={431} size={77} ink="#e0e4eb" font="serif">TEXAS</Legend>
    <Legend y={451} width={262} size={38} ink="#e0e4eb" font="condensed">E S T ★ 1 8 3 6</Legend>
  </SeriesPlate>;
}
