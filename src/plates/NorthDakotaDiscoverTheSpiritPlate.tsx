"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Hills, Waves } from "../internal/Landscape.js";

export default function NorthDakotaDiscoverTheSpiritPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="North Dakota" field={["#247db6", "#e3f0fb", "#e7b279"]}
    serial={{ ink: "#231b20", start: 131, end: 893, top: 161, bottom: 347, weight: 24 }} wells={[[837,23,130,85]]}>
    <Hills y={423} ink="#ad7342" />
    <Waves y={443} ink="#e4b238" />
    <rect x="229" y="391" width="534" height="56" fill="#201a23" rx="0" />
    <path fill="#571f20" d="M58 435Q53 377 80 369Q99 343 149 367L171 358L189 383L215 388L194 423L162 413L152 448H132L127 416H88L77 442Z" />
    <Legend y={112} width={449} size={80} ink="#fff" font="script">Discover the Spirit</Legend>
    <Legend y={436} width={475} size={43} ink="#fff">NORTH DAKOTA</Legend>
    <Legend y={482} width={407} size={24} ink="#191821" font="sans">PEACE GARDEN STATE</Legend>
  </SeriesPlate>;
}
