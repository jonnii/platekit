"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Waves } from "../internal/Landscape.js";

export default function FloridaBayPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Florida" field={["#995018", "#e9a03f", "#b87c22"]}
    serial={{ ink: "#191821", start: 380, end: 943, top: 149, bottom: 360, weight: 24 }} wells={[[837,37,118,66]]}>
    <Waves y={242} ink="#ce934a" />
    <path fill="#191821" d="M41 345H350L290 383H79ZM115 357L127 224H151L178 360ZM249 364L237 254H264L280 362Z" />
    <circle cx="139" cy="210" r="19" fill="#191821" />
    <circle cx="252" cy="238" r="18" fill="#191821" />
    <path fill="none" d="M157 281L55 58M258 280L340 168" stroke="#191821" strokeWidth="6" />
    <Legend y={98} width={435} size={77} ink="#191821" font="sans">FLORIDA</Legend>
    <Legend y={454} width={471} size={44} ink="#191821" font="sans">FLORIDA BAY FOREVER</Legend>
  </SeriesPlate>;
}
