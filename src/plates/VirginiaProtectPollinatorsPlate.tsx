"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Bloom, Butterfly } from "../internal/Wildlife.js";

export default function VirginiaProtectPollinatorsPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Virginia" field={["#edeef6", "#f7f2af", "#d2c350"]}
    serial={{ ink: "#152a54", start: 255, end: 941, top: 171, bottom: 365, weight: 21 }} wells={[[53,65,98,30],[842,65,98,30]]}>
    <Bloom x={56} y={391} size={130} ink="#db94a3" />
    <Bloom x={98} y={144} size={128} ink="#f4bd32" />
    <Bloom x={926} y={446} size={91} ink="#f1bfcb" />
    <Bloom x={812} y={73} size={54} ink="#ffdb46" />
    <Butterfly x={126} y={240} size={186} ink="#f29428" />
    <Butterfly x={175} y={356} size={130} ink="#d45629" />
    <Legend y={112} width={475} size={94} ink="#152a54" font="serif">VIRGINIA</Legend>
    <Legend y={456} width={528} size={43} ink="#152a54" font="sans">Protect Pollinators</Legend>
  </SeriesPlate>;
}
