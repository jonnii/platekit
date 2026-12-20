"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Bear } from "../internal/Wildlife.js";
import { Hills } from "../internal/Landscape.js";

export default function VirginiaShenandoahPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Virginia" field={["#61bfd8", "#e4efb7", "#94d445"]}
    serial={{ ink: "#152a54", start: 255, end: 950, top: 153, bottom: 362, weight: 21 }} wells={[[53,65,98,30],[842,65,98,30]]}>
    <Hills y={206} ink="#517c9e" />
    <Hills y={286} ink="#77ae54" />
    <Hills y={385} ink="#add035" />
    <Bear x={-62} y={126} size={328} ink="#14101b" />
    <path fill="#18171d" d="M0 249H211L161 361L229 482H0Z" />
    <path fill="#d7ec36" d="M655 500L1000 271V500Z" />
    <path fill="none" d="M590 505Q824 445 1001 290" stroke="#fffbd8" strokeWidth="20" />
    <Legend y={112} width={475} size={94} ink="#152a54" font="serif">VIRGINIA</Legend>
    <Legend y={456} width={544} size={38} ink="#152a54" font="serif">Shenandoah National Park</Legend>
  </SeriesPlate>;
}
