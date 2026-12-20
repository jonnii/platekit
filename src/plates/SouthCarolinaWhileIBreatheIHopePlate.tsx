"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function SouthCarolinaWhileIBreatheIHopePlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="South Carolina" field={["#1c325a", "#efedf2", "#f8f5e9", "#f1f3ec", "#323959"]}
    serial={{ ink: "#263342", start: 61, end: 935, top: 158, bottom: 356, weight: 28, reserveGap: true, gap: [383, 612] }} wells={[[833,390,122,84]]}>
    <rect x="22" y="380" width="956" height="105" fill="#273762" />
    <path fill="#485676" d="M492 376L495 249L457 274L467 247L428 253L459 222L430 212L479 208L460 180L492 193L506 164L513 193L548 181L532 206L567 211L540 227L569 253L530 243L539 269L510 247L511 376Z" />
    <path fill="#b79876" d="M432 150A25 25 0 1 0 468 123A19 19 0 0 1 432 150Z" />
    <Legend y={87} width={472} size={58} ink="#fff" font="script">While I Breathe, I Hope</Legend>
    <Legend y={460} width={537} size={69} ink="#fff" font="condensed">SOUTH CAROLINA</Legend>
  </SeriesPlate>;
}
