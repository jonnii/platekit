"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Bear } from "../internal/Wildlife.js";
import { Hills, Waves } from "../internal/Landscape.js";

export default function FloridaConserveWildlifePlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Florida" field={["#1c826b", "#94c3a7", "#97985b"]}
    serial={{ ink: "#fff", start: 380, end: 943, top: 149, bottom: 360, weight: 24 }} wells={[[837,37,118,66]]}>
    <Hills y={243} ink="#193f3c" />
    <Waves y={293} ink="#c8b67c" />
    <Bear x={53} y={190} size={311} ink="#121d17" />
    <path fill="#133728" d="M22 436L36 80L155 91L110 105L49 100L106 130L78 163L53 124L41 402Z" />
    <Waves y={409} ink="#163b29" />
    <Legend y={98} width={435} size={77} ink="#fff" font="sans">FLORIDA</Legend>
    <Legend y={454} width={471} size={44} ink="#fff" font="sans">CONSERVE WILDLIFE</Legend>
  </SeriesPlate>;
}
