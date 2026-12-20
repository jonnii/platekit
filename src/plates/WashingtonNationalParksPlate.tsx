"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend, Stack } from "../internal/SeriesPlate.js";
import { Hills, Waves } from "../internal/Landscape.js";

export default function WashingtonNationalParksPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Washington" field={["#a88e99", "#eef2ff", "#a1a9ac", "#f0e6de"]}
    serial={{ ink: "#19191e", start: 360, end: 952, top: 184, bottom: 397, weight: 21 }} wells={[[694,56,117,83],[811,56,117,83]]}>
    <Hills y={211} ink="#788294" /><Hills y={269} ink="#6e7b88" />
    <path fill="#b5b5b8" d="M0 366L191 285L329 321L468 262L600 309L744 285L1000 365V450H0Z" />
    <Waves y={412} ink="#dad6d4" />
    <rect x="231" y="158" width="734" height="244" fill="#f9f8ef" opacity=".27" rx="85" />
    <Stack code="NP" ink="#111" x={289} size={89} />
    <Legend y={134} width={543} size={80} ink="#19191e" x={337}>WASHINGTON</Legend>
    <Legend y={463} width={493} size={42} ink="#19191e" font="serif">Preserve Our National Parks</Legend>
  </SeriesPlate>;
}
