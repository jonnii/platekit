"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function PennsylvaniaStatePaUsPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Pennsylvania" field={["#1c4684", "#f6fbff", "#f5f6f6", "#f5f5ed", "#e8b822"]}
    serial={{ ink: "#152a54", start: 75, end: 939, top: 140, bottom: 355, weight: 24, gap: [400, 478], split: [3, 4], separator: <path d="M406 218H470L455 277H421Z" fill="#192956" /> }} wells={[[43,35,128,81]]}>
    <Legend y={86} width={477} size={66} ink="#fff" font="serif">PENNSYLVANIA</Legend>
    <Legend y={460} width={490} size={41} ink="#152a54" font="serif">WWW.STATE.PA.US</Legend>
  </SeriesPlate>;
}
