"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Butterfly } from "../internal/Wildlife.js";

export default function VirginiaButterflyHeritagePlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Virginia" field="#fffef8"
    serial={{ ink: "#191821", start: 68, end: 758, top: 154, bottom: 361, weight: 21 }} wells={[[53,65,98,30],[842,65,98,30]]}>
    <Butterfly x={880} y={259} size={151} ink="#f5d544" />
    <Legend y={423} width={335} size={29} ink="#152a54" font="serif">TIGER SWALLOWTAIL</Legend>
    <Legend y={460} width={252} size={28} ink="#152a54" font="serif">STATE INSECT</Legend>
    <Legend y={112} width={475} size={94} ink="#153b83" font="serif">VIRGINIA</Legend>
  </SeriesPlate>;
}
