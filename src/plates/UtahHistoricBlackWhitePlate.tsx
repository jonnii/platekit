"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate from "../internal/SeriesPlate.js";
import { Stamp } from "../internal/VariantPlate.js";

export default function UtahHistoricBlackWhitePlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Utah" field="#080808" rim="#272727"
    serial={{ ink: "#fff", start: 154, end: 846, top: 152, bottom: 379, weight: 21 }}>
    <Stamp text="UTAH" ink="white" top={43} height={70} width={300} />
  </SeriesPlate>;
}
