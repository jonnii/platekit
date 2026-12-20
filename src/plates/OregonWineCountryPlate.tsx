"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend, Stack } from "../internal/SeriesPlate.js";
import { Hills, Waves } from "../internal/Landscape.js";

export default function OregonWineCountryPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Oregon" field={["#223970", "#809a99", "#5c531c"]}
    serial={{ ink: "#fff", start: 328, end: 949, top: 156, bottom: 367, weight: 23 }} wells={[[41,382,139,83],[819,382,140,83]]}>
    <Hills y={203} ink="#395642" />
    <Waves y={265} ink="#877338" />
    <path fill="#42561f" d="M-130 500L455 250L-29 500Z" />
    <path fill="#42561f" d="M23 500L472 250L124 500Z" />
    <path fill="#42561f" d="M176 500L489 250L277 500Z" />
    <path fill="#42561f" d="M329 500L506 250L430 500Z" />
    <path fill="#42561f" d="M482 500L523 250L583 500Z" />
    <path fill="#42561f" d="M635 500L540 250L736 500Z" />
    <path fill="#42561f" d="M788 500L557 250L889 500Z" />
    <path fill="#42561f" d="M941 500L574 250L1042 500Z" />
    <path fill="#42561f" d="M1094 500L591 250L1195 500Z" />
    <Legend y={96} width={347} size={94} ink="#fff" font="serif">Oregon</Legend>
    <Stack code="WC" x={113} ink="#fff" size={91} />
    <Legend y={452} width={411} size={37} ink="#fff" font="sans">WINE COUNTRY</Legend>
  </SeriesPlate>;
}
