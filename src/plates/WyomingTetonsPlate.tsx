"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Hills, Forest } from "../internal/Landscape.js";
import { Rider } from "../internal/PreviousIllustrations.js";

export default function WyomingTetonsPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Wyoming" field={["#9fbace", "#e9f4f8", "#5a908f"]}
    serial={{ ink: "#151827", start: 43, end: 964, top: 142, bottom: 342, weight: 24, gap: [234, 421], reserveGap: true, split: [2, 4] }} wells={[[63,38,109,69]]}>
    <Hills y={249} ink="#a8b9c6" />
    <path fill="#f5f0de" d="M0 193L73 169L119 191L295 164L445 217L553 138H702L792 189L880 161L1000 225V248L892 201L824 244L644 179L498 214L369 232L268 199L90 232L0 214Z" />
    <Hills y={364} ink="#739eb2" />
    <Forest y={408} ink="#234440" />
    <Legend y={445} width={453} size={93} ink="#f9f7ee" font="serif" outline="#152131">WYOMING</Legend>
    <g transform="translate(-29 1) scale(.91 .96)">
      <Rider />
    </g>
  </SeriesPlate>;
}
