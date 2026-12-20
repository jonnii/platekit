"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Hills, Waves } from "../internal/Landscape.js";
import { Rider } from "../internal/PreviousIllustrations.js";

export default function WyomingGreenRiverLakesPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Wyoming" field={["#508bbe", "#93c9e8", "#f1cb7a"]} rim="#ac6c26"
    serial={{ ink: "#151827", start: 51, end: 943, top: 166, bottom: 355, weight: 24, gap: [168, 435], reserveGap: true, split: [1, 4] }} wells={[[63,38,109,69]]}>
    <Hills y={249} ink="#a8b9c6" />
    <path fill="#f5f0de" d="M0 193L73 169L119 191L295 164L445 217L553 138H702L792 189L880 161L1000 225V248L892 201L824 244L644 179L498 214L369 232L268 199L90 232L0 214Z" />
    <Waves y={334} ink="#ded0a8" />
    <Waves y={428} ink="#9db4bf" />
    <Legend y={94} width={399} size={78} ink="#ffcd44" font="serif" outline="#693e25">WYOMING</Legend>
    <g transform="translate(-66 -30) scale(.91 1.04)">
      <Rider />
    </g>
  </SeriesPlate>;
}
