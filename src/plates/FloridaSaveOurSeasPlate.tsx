"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Dolphin } from "../internal/Coastal.js";
import { Waves } from "../internal/Landscape.js";

export default function FloridaSaveOurSeasPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Florida" field={["#25609c", "#7acbe3", "#d0f2f5"]}
    serial={{ ink: "#191821", start: 380, end: 943, top: 149, bottom: 360, weight: 24 }} wells={[[837,37,118,66]]}>
    <Waves y={424} ink="#335d78" />
    <Dolphin x={32} y={124} size={321} ink="#75899a" />
    <path fill="#4e7486" d="M99 199L110 97L189 153Z" />
    <Legend y={98} width={435} size={77} ink="#ffcd44" font="sans">FLORIDA</Legend>
    <Legend y={454} width={471} size={44} ink="#ffcd44" font="sans">SAVE OUR SEAS</Legend>
  </SeriesPlate>;
}
