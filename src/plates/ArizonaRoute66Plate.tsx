"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Hills } from "../internal/Landscape.js";

export default function ArizonaRoute66Plate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Arizona" field={["#2d92a9", "#afaa76", "#cb853a"]}
    serial={{ ink: "#15151b", start: 278, end: 965, top: 181, bottom: 322, weight: 39 }} wells={[[839,26,130,98]]}>
    <Hills y={446} ink="#37212a" />
    <path d="M35 173L83 129Q149 162 208 129L252 173Q224 230 246 270Q264 329 204 339L145 356L84 339Q27 328 47 263Q59 221 35 173Z" fill="#e4e7df" stroke="#151717" strokeWidth="10" />
    <path d="M61 214H226" stroke="#171819" strokeWidth="8" />
    <Legend y={204} width={123} size={42} ink="#15151b" x={145}>ROUTE</Legend>
    <Legend y={318} width={139} size={89} ink="#15151b" x={145}>66</Legend>
    <Legend y={249} width={51} size={35} ink="#15151b" x={145}>US</Legend>
    <Legend y={77} width={405} size={62} ink="#15151b">GET YOUR KICKS</Legend>
    <Legend y={150} width={485} size={77} ink="#004962">ARIZONA</Legend>
    <Legend y={459} width={422} size={43} ink="#e55f32" font="condensed">GRAND CANYON STATE</Legend>
  </SeriesPlate>;
}
