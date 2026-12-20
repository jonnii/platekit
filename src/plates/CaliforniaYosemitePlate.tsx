"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Pine } from "../internal/BaselinePlate.js";
import { Hills } from "../internal/Landscape.js";
import { TracedLettering } from "../internal/Lettering.js";
import { CA_NAME } from "../internal/traces/ca.js";

export default function CaliforniaYosemitePlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="California" field={["#f5f6f4", "#c9dce7", "#a0ad99"]}
    serial={{ ink: "#162957", start: 48, end: 952, top: 202, bottom: 400, weight: 24, reserveGap: true, gap: [418,582] }} wells={[[49,43,138,94],[805,47,143,94]]}>
    <path fill="#d1c4d4" d="M0 60L218 103L269 307L405 371L486 318L567 143L704 108L779 41L1000 62V500H0Z" />
    <path fill="#fff9e5" d="M0 65L157 58L211 97L240 262L198 202L187 233L84 168L0 144ZM601 288L636 170L818 85L1000 115V290L833 236L740 352Z" />
    <Hills y={447} ink="#92a783" />
    {[91,121,271,701,781,812,832,930].map(x => <Pine key={x} x={x} y={355-x%91} size={97+x%91} fill="#638265" />)}
    <TracedLettering text="California" fill="#c03021" paths={[{ d: CA_NAME() }]} />
    <Legend y={466} width={507} size={44} ink="#6c2015">YOSEMITE NATIONAL PARK</Legend>
  </SeriesPlate>;
}
