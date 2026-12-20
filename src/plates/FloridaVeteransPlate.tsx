"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Flag } from "../internal/Landscape.js";

export default function FloridaVeteransPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Florida" field="#c3d0dc"
    serial={{ ink: "#131315", start: 209, end: 820, top: 145, bottom: 369, weight: 26 }} wells={[[837,37,118,66]]}>
    <g opacity=".36" transform="translate(-125 -73) rotate(-14 500 250) scale(1.55)"><Flag /></g>
    <Legend y={100} width={399} size={76} ink="#131315">FLORIDA</Legend>
    <Legend y={453} width={502} size={52} ink="#131315">VETERAN</Legend>
  </SeriesPlate>;
}
