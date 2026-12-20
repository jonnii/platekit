"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend, Stack } from "../internal/SeriesPlate.js";
import { Bear, Bloom } from "../internal/Wildlife.js";
import { Hills } from "../internal/Landscape.js";

export default function WashingtonBlackBearPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Washington" field={["#edf0f4", "#b4bfbd", "#d3cdbd"]}
    serial={{ ink: "#191821", start: 362, end: 951, top: 182, bottom: 395, weight: 22 }} wells={[[694,56,117,83],[811,56,117,83]]}>
    <Hills y={262} ink="#a4a09f" />
    <Hills y={436} ink="#768457" />
    <Bear x={4} y={190} size={219} ink="#201911" />
    <Bloom x={125} y={411} size={59} ink="#c596b9" />
    <Stack code="WB" x={281} ink="#191821" size={83} />
    <Legend y={134} width={546} size={77} ink="#191821" x={346}>WASHINGTON</Legend>
    <Legend y={463} width={477} size={39} ink="#191821" font="sans">WASHINGTON’S WILDLIFE</Legend>
  </SeriesPlate>;
}
