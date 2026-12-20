"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend, Stack } from "../internal/SeriesPlate.js";

export default function NevadaGoldenKnightsPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Nevada" field={["#131417", "#36383e", "#1d1c20"]}
    serial={{ ink: "#fff", start: 447, end: 938, top: 161, bottom: 363, weight: 34 }} wells={[[835,42,125,84]]}>
    <path fill="#c6aa63" d="M77 123H276V262L247 340L169 412L93 344L66 274Z" />
    <path fill="#30303a" d="M91 136H251V255L232 326L168 384L104 320L85 259Z" />
    <path fill="#c6aa63" d="M170 96L237 153L221 271L166 351L108 259L101 163Z" />
    <path fill="#26242c" d="M108 198L158 223L170 299L182 223L230 198L170 341Z" />
    <Stack code="GK" x={372} ink="#f8f7f2" />
    <Legend y={96} width={464} size={92} ink="#efd578" font="serif">NEVADA</Legend>
    <Legend y={446} width={305} size={47} ink="#efd578" font="condensed">VEGAS BORN</Legend>
  </SeriesPlate>;
}
