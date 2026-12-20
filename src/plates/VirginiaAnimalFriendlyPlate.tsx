"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Cat, Dog } from "../internal/Wildlife.js";

export default function VirginiaAnimalFriendlyPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Virginia" field="#fffefa"
    serial={{ ink: "#152a54", start: 252, end: 931, top: 156, bottom: 355, weight: 21 }} wells={[[53,65,98,30],[842,65,98,30]]}>
    <Dog x={70} y={137} size={139} ink="#c83722" />
    <Cat x={138} y={208} size={104} ink="#191924" />
    <Legend y={451} width={479} size={44} ink="#b32227" font="serif">I’m animal friendly</Legend>
    <Legend y={112} width={475} size={94} ink="#153b83" font="serif">VIRGINIA</Legend>
  </SeriesPlate>;
}
