"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Fish } from "../internal/Wildlife.js";

export default function FloridaSpringsPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Florida" field={["#b5d6df", "#749db9", "#82cdc9"]}
    serial={{ ink: "#152a54", start: 51, end: 945, top: 149, bottom: 360, weight: 24, gap: [383, 610], reserveGap: true }} wells={[[837,37,118,66]]}>
    <path fill="#244179" d="M0 0H251Q29 121 30 431H0ZM1000 0H740Q984 83 989 437H1000Z" />
    <circle cx="454" cy="224" r="27" fill="#152a54" />
    <path fill="#152a54" d="M418 211L440 254L505 308L611 320L599 296L524 275L556 237L489 248L495 177L471 190Z" />
    <Fish x={539} y={120} size={52} ink="#152a54" />
    <Fish x={475} y={133} size={45} ink="#152a54" />
    <Legend y={98} width={435} size={77} ink="#152a54" font="sans">FLORIDA</Legend>
    <Legend y={454} width={471} size={44} ink="#152a54" font="sans">Protect Florida Springs</Legend>
  </SeriesPlate>;
}
