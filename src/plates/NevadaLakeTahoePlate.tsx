"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Hills, Waves } from "../internal/Landscape.js";

export default function NevadaLakeTahoePlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Nevada" field={["#a3d9ec", "#f4efef", "#d7bddd", "#f2fcfe", "#afdeec"]}
    serial={{ ink: "#234071", start: 181, end: 902, top: 151, bottom: 349, weight: 26 }}>
    <Hills y={184} ink="#aa91bd" />
    <path fill="#fff" d="M80 163L102 139L138 163L102 152ZM212 150L281 101L350 141L293 125L264 143ZM676 144L748 119L818 150L750 135Z" />
    <Waves y={358} ink="#eae8f1" />
    <Legend y={98} width={467} size={88} ink="#161414" font="serif">NEVADA</Legend>
    <Legend y={449} width={480} size={49} ink="#161414" font="serif">Protect Lake Tahoe</Legend>
    <Legend y={351} width={126} size={277} ink="#2f4273" font="condensed" x={102}>LT</Legend>
  </SeriesPlate>;
}
