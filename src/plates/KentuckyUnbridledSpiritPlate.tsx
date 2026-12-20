"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function KentuckyUnbridledSpiritPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Kentucky" field={["#f5f6f6", "#fff", "#dceaf6", "#5196c8"]}
    serial={{ ink: "#152a54", start: 105, end: 901, top: 147, bottom: 351, weight: 24, gap: [424, 578], reserveGap: true }} wells={[[46,388,126,70],[830,388,126,70]]}>
    <Legend y={86} width={384} size={85} ink="#243e6e" font="script">Kentucky</Legend>
    <Legend y={111} width={201} size={22} ink="#152a54">UNBRIDLED SPIRIT</Legend>
    <path fill="#f3f5f5" d="M425 268L449 250L457 230L486 226L521 195L547 216L559 201L574 238L544 269Z" stroke="#233f69" strokeWidth="4" />
    <rect x="263" y="393" width="474" height="69" fill="#224988" rx="6" />
  </SeriesPlate>;
}
