"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function OntarioPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Ontario" field="#f4f6fa"
    serial={{ ink: "#103f80", start: 43, end: 957, top: 129, bottom: 372, weight: 30, gap: [502, 601], reserveGap: true, split: [4, 3] }}>
    <g fill="#103f80">
      <path d="M531 269L514 216Q507 188 539 201Q553 172 567 200Q597 189 591 216L574 269Z" />
      <path fill="white" d="M532 241L523 212Q534 204 542 218L552 239L564 216Q577 201 581 214L573 241H563V226L552 249L540 226V241Z" />
      <path d="M550 165H557V188H550ZM542 172H565V178H542Z" />
    </g>
    <Legend y={109} width={408} size={86} ink="#123672" font="serif" weight={500}>ONTARIO</Legend>
    <Legend y={426} width={479} size={42} ink="#11366a" font="serif">YOURS TO DISCOVER</Legend>
  </SeriesPlate>;
}
