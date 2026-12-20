"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function HawaiiVolcanoesPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Hawaii" field={["#eda685", "#cc9a7c", "#65bda3", "#1d6d70"]}
    serial={{ ink: "#f6f4f0", start: 310, end: 949, top: 135, bottom: 353, weight: 27 }} wells={[[840,23,127,93]]}>
    <path fill="#201629" d="M0 430L206 377L329 322L495 267L581 212L691 266L769 288L1000 389V500H0Z" />
    <path fill="#ff1545" d="M528 261L569 206L617 92L595 212L648 198L612 254L745 317L602 344L701 387L822 500H729L665 428L546 338L653 314Z" />
    <path fill="#ef3557" d="M20 391Q237 299 401 328L205 341Z" />
    <Legend y={78} width={270} size={55} ink="#fff">HAWAII</Legend>
    <Legend y={436} width={264} size={34} ink="#fff">ALOHA STATE</Legend>
    <Legend y={471} width={505} size={29} ink="#fff">HAWAI‘I VOLCANOES NATL. PARK</Legend>
    <g fill="none" stroke="#fff0d2" strokeWidth="4">
      <path d="M109 197H254V295L177 335L109 295Z" /><path d="M87 269H276M108 227H254" /></g>
    <Legend y={258} width={138} size={29} ink="#fff1c9" font="condensed" x={180}>SINCE 1916</Legend>
  </SeriesPlate>;
}
