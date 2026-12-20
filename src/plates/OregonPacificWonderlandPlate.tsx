"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Stamp } from "../internal/VariantPlate.js";

export default function OregonPacificWonderlandPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Oregon" field="#1c3671" rim="#ffce08"
    serial={{ ink: "#ffce08", start: 423, end: 945, top: 154, bottom: 346, weight: 40 }} wells={[[42,393,121,76],[841,393,120,76]]}>
    <Stamp text="OREGON" ink="#ffce08" top={49} height={54} width={366} />
    <Stamp text="OA" ink="#ffce08" top={155} height={185} width={221} x={152} weight={122} />
    <rect x="328" y="231" width="54" height="31" fill="#ffce08" />
    <Legend y={449} width={533} size={48} ink="#ffce08">PACIFIC WONDERLAND</Legend>
  </SeriesPlate>;
}
