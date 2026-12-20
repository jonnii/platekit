"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function MissouriBluebirdPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Missouri" field={["#ebeced", "#d5e3ef", "#93bdec"]}
    serial={{ ink: "#152a54", start: 50, end: 947, top: 151, bottom: 358, weight: 24, gap: [439, 553], reserveGap: true }} wells={[[38,38,126,70],[447,184,98,126]]}>
    <Legend y={86} width={338} size={80} ink="#4b4741" font="script">Missouri</Legend>
    <Legend y={116} width={214} size={26} ink="#373a41">SHOW ME STATE</Legend>
    <path fill="#e9e6da" d="M300 113H531L578 186L571 227L661 295L639 348L673 375L644 423H600L611 392H322L324 225L292 195L327 158Z" stroke="#837e78" strokeWidth="4" />
    <path fill="#334b8c" d="M403 481L459 408Q482 378 501 410L526 414L493 425L462 452Z" />
    <path fill="#c16b38" d="M443 446L486 407L475 444Z" />
  </SeriesPlate>;
}
