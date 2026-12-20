"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function NevadaSilverStatePlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Nevada" field={["#fed352", "#d4dde1", "#f4e7d8", "#224067"]}
    serial={{ ink: "#152a54", start: 52, end: 946, top: 165, bottom: 363, weight: 24, gap: [425, 568], reserveGap: true }} wells={[[834,42,120,77]]}>
    <path fill="#8192a8" d="M0 129L83 66L133 112L193 63L263 112L323 81L405 136L526 99L637 151L719 80L763 103L804 54L877 88L944 70L1000 126V186H0Z" />
    <path fill="#eceef0" d="M0 142L87 93L137 139L193 77L264 134L354 100L537 172L691 113L820 141L904 92L1000 153V179H0Z" />
    <Legend y={108} width={448} size={102} ink="#122242" font="serif">NEVADA</Legend>
    <Legend y={462} width={352} size={29} ink="#fff" font="serif">THE SILVER STATE</Legend>
    <path fill="#152a54" d="M477 216H524V287L477 250Z" />
  </SeriesPlate>;
}
