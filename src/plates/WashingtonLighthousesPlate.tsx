"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend, Stack } from "../internal/SeriesPlate.js";
import { Lighthouse } from "../internal/Coastal.js";

export default function WashingtonLighthousesPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Washington" field={["#d5b9dd", "#fff", "#efe3ce"]}
    serial={{ ink: "#191821", start: 341, end: 951, top: 182, bottom: 395, weight: 22 }} wells={[[694,56,117,83],[811,56,117,83]]}>
    <rect x="20" y="374" width="267" height="68" fill="#906e80" rx="0" />
    <path fill="#84464b" d="M0 383L87 321L166 382Z" />
    <Lighthouse x={167} y={144} size={1.36} color="#ac889b" />
    <Stack code="LH" x={273} ink="#191821" size={83} />
    <Legend y={134} width={546} size={77} ink="#191821" x={346}>WASHINGTON</Legend>
    <Legend y={463} width={344} size={39} ink="#191821" font="sans">Lighthouses</Legend>
  </SeriesPlate>;
}
