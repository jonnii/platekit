"use client";

import type { PlateProps } from "../types.js";
import MexicoPassenger, { Flower, Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function MorelosPlate(props: PlateProps) {
  return <MexicoPassenger {...props} jurisdiction="Morelos" marker="T" ink="#15432e" markerInk="#dfc260" field="#fffee5">
    <rect y="0" width="1000" height="115" fill="#192c1d" />
    <rect y="375" width="1000" height="135" fill="#203527" />
    <Flower x={367} y={62} ink="#af9e50" />
    <Legend y={74} width={245} size={44} ink="#ffe08b" x={557}>MORELOS</Legend>
    <Legend y={425} width={244} size={35} ink="#ecd775">LA TIERRA</Legend>
    <Legend y={464} width={289} size={42} ink="#ecd775">QUE NOS UNE</Legend>
    <Flower x={294} y={420} ink="#c49531" />
    <Flower x={706} y={420} ink="#c49531" />
    <Seal x={82} y={418} ink="#c2b55e" />
  </MexicoPassenger>;
}
