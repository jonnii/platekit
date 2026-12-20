"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Hills, Waves } from "../internal/Landscape.js";

export default function VirginiaScenicPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Virginia" field={["#b8ecfb", "#f8fcfe", "#ffffff", "#9dd9f1"]}
    serial={{ ink: "#162957", start: 169, end: 851, top: 164, bottom: 369, weight: 21 }} wells={[[43,49,120,49],[830,49,120,49]]}>
    <Hills y={396} ink="#afddf2" /><Waves y={415} ink="#58c791" /><Waves y={446} ink="#ebe7dc" />
    <Legend y={113} width={469} size={98} ink="#162957" font="serif">VIRGINIA</Legend>
  </SeriesPlate>;
}
