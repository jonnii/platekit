"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Pine } from "../internal/BaselinePlate.js";

export default function ManitobaPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Manitoba" field={["#fff0da", "#fff4de", "#e9d7ab"]}
    serial={{ ink: "#2b275a", start: 43, end: 958, top: 141, bottom: 357, weight: 29, gap: [434, 553], reserveGap: true }} wells={[[45,376,128,94],[811,379,139,87]]}>
    <path fill="#1a171b" d="M846 60L889 37L932 44L954 61L948 86L936 78L937 100H926L913 78H884L872 100H861L867 77L844 84Z" />
    <path d="M0 189L122 348L438 401H0ZM1000 213L869 337L613 402H1000Z" fill="#057b60" />
    {[32,67,115,141,190,264,747,819,865,926,966].map(x=><Pine key={x} x={x} y={338-Math.abs(500-x)*.46+x%77} size={40+Math.abs(500-x)*.46-x%77} fill="#0e8263" />)}
    <path fill="#fcf4e3" opacity=".46" d="M37 105H962V319L822 367H146L37 317Z" />
    <path d="M0 467Q507 407 1000 459V500H0Z" fill="#da9d27" />
    <path d="M210 471H824" stroke="#ffe060" strokeWidth="29" strokeDasharray="8 7" />
    <Legend y={98} width={189} size={72} ink="#123e83" font="script" x={349}>Friendly</Legend>
    <Legend y={104} width={316} size={85} ink="#123e83" font="serif" x={605}>Manitoba</Legend>
  </SeriesPlate>;
}
