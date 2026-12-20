"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend, Stack } from "../internal/SeriesPlate.js";
import { Elk } from "../internal/Wildlife.js";
import { Hills } from "../internal/Landscape.js";

export default function WashingtonElkPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Washington" field={["#bbd4ec", "#fcfbfd", "#739291"]}
    serial={{ ink: "#191821", start: 361, end: 951, top: 182, bottom: 395, weight: 22 }} wells={[[694,56,117,83],[811,56,117,83]]}>
    <Hills y={261} ink="#bdcddf" />
    <Elk x={12} y={139} size={239} ink="#835f43" />
    <Stack code="WE" x={308} ink="#191821" size={83} />
    <Legend y={134} width={546} size={77} ink="#191821" x={346}>WASHINGTON</Legend>
    <Legend y={463} width={477} size={39} ink="#191821" font="sans">WASHINGTON’S WILDLIFE</Legend>
  </SeriesPlate>;
}
