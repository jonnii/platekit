"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Hills, Waves } from "../internal/Landscape.js";

export default function AlabamaLakesPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Alabama" field={["#ecd88f", "#dfeab9", "#96c7d3"]}
    serial={{ ink: "#191821", start: 115, end: 885, top: 163, bottom: 363, weight: 24 }} wells={[[43,46,126,70],[834,46,126,70]]}>
    <circle cx="86" cy="168" r="52" fill="#fff4cf" />
    <Hills y={234} ink="#a3c797" />
    <Hills y={287} ink="#77b076" />
    <Hills y={390} ink="#376352" />
    <Waves y={395} ink="#326fa4" />
    <Waves y={466} ink="#5ca8cf" />
    <path fill="white" d="M168 469Q219 394 201 389Q174 380 242 364L213 378Q231 409 195 440L219 461Z" />
    <Legend y={116} width={486} size={102} ink="#153b83" font="serif">Alabama</Legend>
  </SeriesPlate>;
}
