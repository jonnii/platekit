"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Hills, Waves } from "../internal/Landscape.js";

export default function FloridaStateParksPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Florida" field={["#6fb0de", "#b3dad1", "#1e9991"]}
    serial={{ ink: "#fff", start: 51, end: 945, top: 149, bottom: 360, weight: 24, gap: [383, 610], reserveGap: true }} wells={[[837,37,118,66]]}>
    <Hills y={245} ink="#1e7451" />
    <Waves y={266} ink="#218f8a" />
    <path fill="#712924" d="M417 346L552 346L505 292L487 291Z" />
    <path fill="#c58b58" d="M449 318L483 243L514 243L548 318L503 291Z" />
    <path fill="#1c684b" d="M0 0H227L437 280L0 245ZM1000 0H817L561 253L1000 293Z" />
    <Legend y={98} width={435} size={77} ink="#fff" font="sans">FLORIDA</Legend>
    <Legend y={454} width={560} size={44} ink="#fff" font="sans">EXPLORE OUR STATE PARKS</Legend>
  </SeriesPlate>;
}
