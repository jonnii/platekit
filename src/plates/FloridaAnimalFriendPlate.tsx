"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Cat, Dog } from "../internal/Wildlife.js";
import { Waves } from "../internal/Landscape.js";

export default function FloridaAnimalFriendPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Florida" field={["#67acc4", "#bbd8d7", "#eddfbc"]}
    serial={{ ink: "#191821", start: 378, end: 943, top: 149, bottom: 360, weight: 24 }} wells={[[837,37,118,66]]}>
    <Waves y={293} ink="#b6b095" />
    <Dog x={35} y={158} size={185} ink="#624330" />
    <Cat x={167} y={221} size={138} ink="#a09e98" />
    <Legend y={74} width={124} size={29} ink="#fff" x={127}>SPAY</Legend>
    <Legend y={103} width={153} size={29} ink="#fff" x={127}>NEUTER</Legend>
    <Legend y={98} width={435} size={77} ink="#152a54" font="sans">FLORIDA</Legend>
    <Legend y={454} width={471} size={44} ink="#152a54" font="sans">ANIMAL FRIEND</Legend>
  </SeriesPlate>;
}
