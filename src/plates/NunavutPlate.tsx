"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function NunavutPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Nunavut" field={["#434568", "#9087b6", "#719cc5", "#e2e9ee"]}
    serial={{ ink: "#2c2e38", start: 43, end: 957, top: 111, bottom: 352, weight: 33, gap: [427, 557], reserveGap: true }} wells={[[254,375,94,82],[639,375,95,82]]}>
    <path fill="#cfdec4" d="M24 122Q204 91 246 28Q295 -2 431 28Q578 72 840 0Q772 86 424 65Q311 64 278 132L165 257L26 209Z" />
    <path d="M28 187Q357 111 608 207T897 93" stroke="#edb5d7" strokeWidth="39" fill="none" opacity=".7" />
    <path d="M41 430Q110 225 314 216L451 154Q504 66 568 149L546 235L476 300L419 440H366L370 324L221 323L96 445Z" fill="#fffdf2" />
    <ellipse cx="493" cy="191" rx="33" ry="26" fill="#d7d3c8" /><path d="M465 155L479 166L465 171ZM521 153L508 166L521 171ZM479 179L507 179L492 196Z" fill="#312d29" />
    <path d="M832 446L872 343L828 334V305H875L891 270L927 281L920 304L961 311V337L918 342L955 443H920L894 366L868 447Z" fill="#635f5c" opacity=".8" />
    <Legend y={465} width={271} size={70} ink="#233349" font="serif">Nunavut</Legend>
  </SeriesPlate>;
}
