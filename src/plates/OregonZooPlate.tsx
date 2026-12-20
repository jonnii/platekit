"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend, Stack } from "../internal/SeriesPlate.js";
import { Bloom } from "../internal/Wildlife.js";
import { Hills } from "../internal/Landscape.js";

export default function OregonZooPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Oregon" field={["#aed1a1", "#829b7a", "#655d56"]}
    serial={{ ink: "#fff", start: 328, end: 949, top: 156, bottom: 367, weight: 23 }} wells={[[41,382,139,83],[819,382,140,83]]}>
    <Hills y={172} ink="#273c27" />
    <circle cx="107" cy="225" r="129" fill="#786868" />
    <path fill="#886d6e" d="M81 161L183 179L254 317Q281 380 365 325Q308 423 228 366Z" />
    <circle cx="157" cy="212" r="11" fill="#191821" />
    <Bloom x={832} y={370} size={203} ink="#ce6480" />
    <Bloom x={715} y={425} size={145} ink="#ddb0ac" />
    <rect x="239" y="390" width="482" height="110" fill="#332f29" rx="0" />
    <Legend y={96} width={347} size={94} ink="#fff" font="serif">Oregon</Legend>
    <Stack code="OZ" x={104} ink="#fff" size={91} />
    <Legend y={452} width={411} size={37} ink="#fff" font="sans">Oregon Zoo</Legend>
  </SeriesPlate>;
}
