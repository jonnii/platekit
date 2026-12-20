"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend, Stack } from "../internal/SeriesPlate.js";
import { Hills, Waves } from "../internal/Landscape.js";

export default function WashingtonOrcaPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Washington" field={["#c5eaea", "#e0eeee", "#aec7cc", "#729d9d"]}
    serial={{ ink: "#19191e", start: 360, end: 952, top: 184, bottom: 397, weight: 21 }} wells={[[694,56,117,83],[811,56,117,83]]}>
    <Hills y={358} ink="#8db1b1" /><Waves y={415} ink="#779698" />
    <path fill="#141924" d="M27 380L71 268L17 212L108 214Q193 138 273 161Q322 185 202 218L198 289L159 259Q65 322 68 406Z" />
    <path fill="#fff" d="M42 383Q122 210 238 204L196 217Q128 261 65 384ZM207 174L245 161L231 180L206 186Z" />
    <Stack code="EW" ink="#111" x={300} size={89} />
    <Legend y={134} width={543} size={80} ink="#19191e" x={337}>WASHINGTON</Legend>
    <Legend y={463} width={373} size={55} ink="#19191e" font="serif">Endangered Wildlife</Legend>
  </SeriesPlate>;
}
