"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function VirginiaScenicAutumnPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Virginia" field="#fffdf5"
    serial={{ ink: "#191821", start: 144, end: 846, top: 183, bottom: 371, weight: 21 }} wells={[[53,65,98,30],[842,65,98,30]]}>
    <g transform="translate(112 66) rotate(0) scale(1.1)">
      <path fill="#e34214" d="M0 -61L15 -29L42 -35L35 -8L54 4L13 26L6 55L-1 27L-44 33L-36 9L-56 -18L-24 -18L-18 -46L-12 -29Z" />
      <path fill="none" d="M0 36V-42" stroke="#953612" strokeWidth="3" />
    </g>
    <g transform="translate(52 314) rotate(43) scale(1.5)">
      <path fill="#ffcf00" d="M0 -61L15 -29L42 -35L35 -8L54 4L13 26L6 55L-1 27L-44 33L-36 9L-56 -18L-24 -18L-18 -46L-12 -29Z" />
      <path fill="none" d="M0 36V-42" stroke="#953612" strokeWidth="3" />
    </g>
    <g transform="translate(189 439) rotate(86) scale(1)">
      <path fill="#ae2014" d="M0 -61L15 -29L42 -35L35 -8L54 4L13 26L6 55L-1 27L-44 33L-36 9L-56 -18L-24 -18L-18 -46L-12 -29Z" />
      <path fill="none" d="M0 36V-42" stroke="#953612" strokeWidth="3" />
    </g>
    <g transform="translate(228 63) rotate(129) scale(1.1)">
      <path fill="#e34214" d="M0 -61L15 -29L42 -35L35 -8L54 4L13 26L6 55L-1 27L-44 33L-36 9L-56 -18L-24 -18L-18 -46L-12 -29Z" />
      <path fill="none" d="M0 36V-42" stroke="#953612" strokeWidth="3" />
    </g>
    <g transform="translate(460 420) rotate(172) scale(1)">
      <path fill="#ffcf00" d="M0 -61L15 -29L42 -35L35 -8L54 4L13 26L6 55L-1 27L-44 33L-36 9L-56 -18L-24 -18L-18 -46L-12 -29Z" />
      <path fill="none" d="M0 36V-42" stroke="#953612" strokeWidth="3" />
    </g>
    <g transform="translate(738 448) rotate(215) scale(1.2)">
      <path fill="#ae2014" d="M0 -61L15 -29L42 -35L35 -8L54 4L13 26L6 55L-1 27L-44 33L-36 9L-56 -18L-24 -18L-18 -46L-12 -29Z" />
      <path fill="none" d="M0 36V-42" stroke="#953612" strokeWidth="3" />
    </g>
    <g transform="translate(859 72) rotate(258) scale(1.4)">
      <path fill="#e34214" d="M0 -61L15 -29L42 -35L35 -8L54 4L13 26L6 55L-1 27L-44 33L-36 9L-56 -18L-24 -18L-18 -46L-12 -29Z" />
      <path fill="none" d="M0 36V-42" stroke="#953612" strokeWidth="3" />
    </g>
    <g transform="translate(934 256) rotate(301) scale(1.2)">
      <path fill="#ffcf00" d="M0 -61L15 -29L42 -35L35 -8L54 4L13 26L6 55L-1 27L-44 33L-36 9L-56 -18L-24 -18L-18 -46L-12 -29Z" />
      <path fill="none" d="M0 36V-42" stroke="#953612" strokeWidth="3" />
    </g>
    <g transform="translate(878 409) rotate(344) scale(0.85)">
      <path fill="#ae2014" d="M0 -61L15 -29L42 -35L35 -8L54 4L13 26L6 55L-1 27L-44 33L-36 9L-56 -18L-24 -18L-18 -46L-12 -29Z" />
      <path fill="none" d="M0 36V-42" stroke="#953612" strokeWidth="3" />
    </g>
    <Legend y={99} width={351} size={87} ink="#191821" font="script">Virginia</Legend>
  </SeriesPlate>;
}
