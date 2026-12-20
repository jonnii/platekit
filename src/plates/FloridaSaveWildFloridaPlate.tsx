"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Bloom, Butterfly } from "../internal/Wildlife.js";
import { Waves } from "../internal/Landscape.js";

export default function FloridaSaveWildFloridaPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Florida" field={["#d5e6dd", "#c5dcb2", "#aec3a8"]}
    serial={{ ink: "#424242", start: 380, end: 943, top: 149, bottom: 360, weight: 24 }} wells={[[837,37,118,66]]}>
    <Waves y={397} ink="#3079a4" />
    <Bloom x={87} y={343} size={162} ink="#f1d050" />
    <Butterfly x={165} y={224} size={243} ink="#2a75a3" />
    <Legend y={98} width={435} size={77} ink="#56583a" font="sans">FLORIDA</Legend>
    <Legend y={454} width={471} size={44} ink="#fff" font="sans">SAVE WILD FLORIDA</Legend>
  </SeriesPlate>;
}
