"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend, Stack } from "../internal/SeriesPlate.js";
import { Cat, Dog } from "../internal/Wildlife.js";
import { Hills } from "../internal/Landscape.js";

export default function WashingtonPetsPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Washington" field={["#8fc3e2", "#daebf0", "#abb468"]}
    serial={{ ink: "#191821", start: 399, end: 951, top: 182, bottom: 395, weight: 22 }} wells={[[694,56,117,83],[811,56,117,83]]}>
    <Hills y={268} ink="#eee" />
    <Dog x={115} y={168} size={164} ink="#b37647" />
    <Cat x={26} y={273} size={122} ink="#727575" />
    <Stack code="PT" x={325} ink="#191821" size={83} />
    <Legend y={134} width={546} size={77} ink="#191821" x={346}>WASHINGTON</Legend>
    <Legend y={463} width={477} size={39} ink="#191821" font="sans">SPAY · NEUTER · ADOPT</Legend>
  </SeriesPlate>;
}
