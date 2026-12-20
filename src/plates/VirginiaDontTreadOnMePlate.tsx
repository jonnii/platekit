"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function VirginiaDontTreadOnMePlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Virginia" field="#ffdc00"
    serial={{ ink: "#15151b", start: 46, end: 956, top: 152, bottom: 359, weight: 24, reserveGap: true, gap: [395, 612] }} wells={[[43,49,120,49],[830,49,120,49]]}>
    <g fill="#bd9634" stroke="#181813" strokeWidth="9">
      <path d="M434 354Q400 320 480 325Q390 286 491 284Q420 242 513 224Q551 166 451 159L439 141Q576 136 543 236Q602 246 544 274Q613 288 548 311Q630 348 561 356Z" />
      <path d="M458 327Q524 319 554 316M473 286L547 275M483 232L546 231M567 329L611 279L602 270L614 247" fill="none" />
    </g>
    <path d="M458 340L558 330M461 301L529 298M474 252L533 245M526 209L546 177" fill="none" stroke="#1a161b" strokeDasharray="10 7" strokeWidth="15" />
    <Legend y={111} width={489} size={99} ink="#15151b" font="serif">VIRGINIA</Legend>
    <Legend y={448} width={475} size={60} ink="#15151b" font="condensed">DONT TREAD ON ME</Legend>
  </SeriesPlate>;
}
