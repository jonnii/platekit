"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Waves } from "../internal/Landscape.js";

export default function AlabamaSweetHomePlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Alabama" field={["#e7c284", "#b8c5db", "#d7dfed", "#3f78ad"]}
    serial={{ ink: "#191821", start: 99, end: 904, top: 150, bottom: 335, weight: 24 }} wells={[[43,46,126,70],[834,46,126,70]]}>
    <Waves y={346} ink="#5892be" />
    <Waves y={397} ink="#b5cadb" />
    <path fill="#152a54" d="M0 373L204 428L290 500H0ZM1000 381L811 428L699 500H1000Z" />
    {Array.from({ length: 20 }, (_, i) => <path key={i} d="M0 0l-15 -93L0 -43L12 -78Z"
      transform={`translate(${i*17+(i>9?666:30)} ${430+i%4*12})`} fill="#183a51" />)}
    <Legend y={83} width={371} size={56} ink="#152a54" font="sans">Sweet Home</Legend>
    <Legend y={468} width={390} size={101} ink="#152a54" font="script">Alabama</Legend>
  </SeriesPlate>;
}
