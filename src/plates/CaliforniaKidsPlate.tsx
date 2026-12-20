"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate from "../internal/SeriesPlate.js";
import { Star } from "../internal/BaselinePlate.js";
import { TracedLettering } from "../internal/Lettering.js";
import { CA_NAME } from "../internal/traces/ca.js";

export default function CaliforniaKidsPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="California" field="#fffefa"
    serial={{ ink: "#162957", start: 248, end: 947, top: 202, bottom: 400, weight: 24 }} wells={[[49,43,138,94],[805,47,143,94]]}>
    <path fill="#182856" d="M116 381Q101 346 71 316Q53 289 73 292L104 315L72 246Q65 218 84 234L123 292L106 218Q108 190 124 208L149 283L151 214Q158 191 168 213L172 294L193 245Q206 228 211 248L191 323L217 298Q239 290 229 315L186 382Z" />
    <path d="M0 414Q88 379 246 413T559 425T1000 395V500H0Z" fill="#9ebd42" />
    {Array.from({ length: 18 }, (_, i) => <Star key={i} x={35+55*i} y={418+i*37%54} size={27+i%3*6} fill={["#f3631b","#fff","#ffe346"][i%3]} />)}
    <TracedLettering text="California" fill="#c03021" paths={[{ d: CA_NAME() }]} />
  </SeriesPlate>;
}
