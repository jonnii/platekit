"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function NewfoundlandandLabradorPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Newfoundland and Labrador" field="#f5f7f8"
    serial={{ ink: "#134b9c", start: 50, end: 950, top: 112, bottom: 329, weight: 32, gap: [427, 557], reserveGap: true }}>
    <path d="M514 387L485 344L519 350L530 327L553 317L538 354L561 348Z" fill="#439a72" />
    <path d="M495 327Q481 305 510 310L528 321Q529 293 552 303L546 329L523 345Z" fill="#cc6950" />
    <Legend y={413} width={325} size={58} ink="#223d53" font="serif">Newfoundland</Legend>
    <Legend y={462} width={207} size={56} ink="#223d53" font="serif">Labrador</Legend>
  </SeriesPlate>;
}
