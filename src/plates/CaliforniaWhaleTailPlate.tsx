"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Waves } from "../internal/Landscape.js";
import { TracedLettering } from "../internal/Lettering.js";
import { CA_NAME } from "../internal/traces/ca.js";

export default function CaliforniaWhaleTailPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="California" field={["#d7e8ee", "#e6ece6", "#8db6cf", "#6691b6"]}
    serial={{ ink: "#162957", start: 65, end: 947, top: 202, bottom: 400, weight: 24 }} wells={[[49,43,138,94],[805,47,143,94]]}>
    <Waves y={339} ink="#688fac" /><Waves y={379} ink="#b5ccde" /><Waves y={405} ink="#4f7196" />
    <path d="M470 352Q463 257 367 235Q189 218 160 93Q247 150 357 140Q457 136 505 199Q553 143 652 130Q715 125 815 67Q759 204 640 229Q545 247 540 352Z" fill="#82766e" opacity=".78" />
    <path d="M0 337Q124 369 225 336T445 338T703 330T1000 336" fill="none" stroke="#eff7ff" strokeWidth="9" />
    <TracedLettering text="California" fill="#c03021" paths={[{ d: CA_NAME() }]} />
    <Legend y={464} width={536} size={42} ink="#fff" outline="#172a4b">PROTECT OUR COAST &amp; OCEAN</Legend>
  </SeriesPlate>;
}
