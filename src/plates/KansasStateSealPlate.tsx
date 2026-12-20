"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Star } from "../internal/BaselinePlate.js";

export default function KansasStateSealPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Kansas" field={["#536b89", "#6281a5", "#98b1cd", "#b3c4d5", "#b9c6d3"]}
    serial={{ ink: "#193556", start: 42, end: 960, top: 180, bottom: 407, weight: 23, gap: [444, 567] }} wells={[[32,38,112,110],[849,37,109,100]]}>
    <rect x="23" y="24" width="955" height="454" rx="25" fill="none" stroke="#34578d" strokeOpacity="0.6" strokeWidth="8" />
    <path d="M20 196Q239 201 334 189T610 175Q742 164 975 185V30H20Z" fill="#415f8b" opacity=".43" />
    <path d="M199 500Q250 144 643 141Q858 142 1000 295V500Z" fill="#cacdd0" opacity=".55" />
    <g fill="none" stroke="#728ba8" opacity=".85" transform="translate(-5 0)">
      <circle cx="626" cy="652" r="509" strokeWidth="4" /><circle cx="626" cy="652" r="499" strokeWidth="10" /><circle cx="626" cy="652" r="481" strokeWidth="20" strokeDasharray="3 5" />
      <circle cx="626" cy="652" r="438" strokeWidth="46" strokeDasharray="6 6 15 3" />
      <circle cx="626" cy="652" r="400" strokeWidth="7" />
      <path d="M282 480L352 472L404 482L499 473L583 462L651 435L725 465L769 459L837 480H962" strokeWidth="5" />
    </g>
    {Array.from({ length: 13 }, (_, i) => <Star key={i} x={375+36*i} y={301+2*(i-6)**2} size={20} fill="#718fb2" />)}
    <path fill="#7696bb" d="M734 489L886 433L825 382L894 421L857 340L907 418L894 320L921 416L938 325L939 423L978 353L954 426L996 396L945 453Z" />
    <path fill="none" stroke="#7288a2" strokeWidth="4" d="M337 495Q422 316 616 312T917 474M260 448Q292 336 387 271" />
    <Legend y={114} width={505} size={103} ink="#162941" font="serif">KANSAS</Legend>
  </SeriesPlate>;
}
