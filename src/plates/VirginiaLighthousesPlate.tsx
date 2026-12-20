"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Lighthouse } from "../internal/Coastal.js";

export default function VirginiaLighthousesPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Virginia" field={["#808bcc", "#deedfa", "#f4e1b9"]}
    serial={{ ink: "#152a54", start: 242, end: 956, top: 166, bottom: 353, weight: 21 }} wells={[[53,65,98,30],[842,65,98,30]]}>
    <Lighthouse x={61} y={145} size={1} color="#b32227" />
    <Lighthouse x={123} y={203} size={0.69} color="#af9e75" />
    <Lighthouse x={185} y={104} size={1.22} color="#191821" />
    <Legend y={112} width={475} size={94} ink="#152a54" font="serif">VIRGINIA</Legend>
    <Legend y={456} width={496} size={52} ink="#152a54" font="condensed">KEEP THE LIGHTS SHINING</Legend>
  </SeriesPlate>;
}
