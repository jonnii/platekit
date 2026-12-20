"use client";

import type { PlateProps } from "../types.js";
import MexicoPassenger from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function ZacatecasPlate(props: PlateProps) {
  return <MexicoPassenger {...props} jurisdiction="Zacatecas" marker="T" ink="#66271e" markerInk="#bf1e31" top={140} bottom={334}>
    <path fill="#ec978f" d="M0 434L279 375L410 336L635 393L1000 394V500H0Z" />
    <path fill="#c3573b" d="M0 470L179 437L342 373L453 410L584 381L739 429H1000V500H0Z" />
    <path fill="#7a332b" d="M365 461L388 403L433 378L457 411L501 430Z" />
    <Legend y={77} width={445} size={62} ink="#9b1931">ZACATECAS</Legend>
    <Legend y={109} width={400} size={22} ink="#72243a">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
  </MexicoPassenger>;
}
