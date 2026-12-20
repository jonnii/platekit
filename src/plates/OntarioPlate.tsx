"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function OntarioPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Ontario" field={["#d2dbe4", "#b0bbc5", "#aeb9c4", "#a8b2bc", "#949ea9"]}
    serial={{ ink: "#103f80", start: 40, end: 960, top: 136, bottom: 370, weight: 30, gap: [496, 604], reserveGap: true, split: [4, 3] }}>
    <rect x="20" y="18" width="960" height="457" rx="27" fill="none" stroke="#eef4fe" strokeWidth="6" opacity=".45" />
    <path d="M20 375V445Q20 481 52 481H948Q980 481 980 445V67" fill="none" stroke="#58616e" strokeWidth="9" opacity=".6" />
    <g fill="#0a4889" transform="translate(8 48) scale(.98 .81)">
      <path d="M531 269L514 216Q507 188 539 201Q553 172 567 200Q597 189 591 216L574 269Z" />
      <path fill="#aebbc4" d="M532 241L523 212Q534 204 542 218L552 239L564 216Q577 201 581 214L573 241H563V226L552 249L540 226V241Z" />
      <path d="M550 165H557V188H550ZM542 172H565V178H542Z" />
    </g>
    <Legend y={111} width={388} size={85} ink="#123672" font="serif" weight={500}>ONTARIO</Legend>
    <Legend y={429} width={456} size={41} ink="#11366a" font="serif">YOURS TO DISCOVER</Legend>
  </SeriesPlate>;
}
