"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend, Stack } from "../internal/SeriesPlate.js";
import { Pine } from "../internal/BaselinePlate.js";
import { Hills, Waves } from "../internal/Landscape.js";

export default function OregonCraterLakePlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Oregon" field={["#247bc8", "#98d6fd", "#1447a1"]}
    serial={{ ink: "#fff", start: 286, end: 947, top: 137, bottom: 363, weight: 25 }} wells={[[42,393,121,76],[841,393,120,76]]}>
    <Hills y={218} ink="#c5a17a" /><Hills y={265} ink="#436245" />
    <Waves y={241} ink="#174998" />
    <path d="M0 294L110 240L185 311L289 289L213 326L360 458L730 455L808 312L1000 245V500H0Z" fill="#426b39" />
    {[35,101,215,772,892,962].map(x => <Pine key={x} x={x} y={228+x%73} size={196} fill="#1e4e30" />)}
    <Stack x={100} code="CB" ink="#fff" />
    <Legend y={94} width={364} size={91} ink="#043177" font="serif">Oregon</Legend>
    <Legend y={455} width={518} size={70} ink="#0a4085" font="serif" outline="#fff">CRATER LAKE</Legend>
  </SeriesPlate>;
}
