"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Hills, Waves } from "../internal/Landscape.js";
import { TracedLettering } from "../internal/Lettering.js";
import { CA_NAME } from "../internal/traces/ca.js";

export default function CaliforniaLakeTahoePlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="California" field={["#ffbb27", "#fff3bd", "#e1edf5", "#81c9ee", "#1598d5"]}
    serial={{ ink: "#162957", start: 65, end: 947, top: 202, bottom: 400, weight: 24 }} wells={[[49,43,138,94],[805,47,143,94]]}>
    <Hills y={226} ink="#8cb6d2" />
    <path fill="#f6f5f3" d="M40 206L99 166L159 213L119 192L102 207L81 192ZM180 209L281 149L347 204L285 180L267 194L251 180ZM587 209L652 187L710 191L738 161L810 195L737 182L717 208L663 195Z" />
    <Waves y={310} ink="#74bfe8" /><Waves y={389} ink="#1f98d7" />
    <TracedLettering text="California" fill="#c03021" paths={[{ d: CA_NAME() }]} />
    <Legend y={459} width={397} size={36} ink="#fff" font="serif">PROTECT LAKE TAHOE</Legend>
  </SeriesPlate>;
}
