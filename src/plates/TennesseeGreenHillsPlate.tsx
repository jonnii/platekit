"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Hills, Waves } from "../internal/Landscape.js";

export default function TennesseeGreenHillsPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Tennessee" field={["#f8f8f8", "#c3cfcb", "#5c8364"]}
    serial={{ ink: "#191821", start: 57, end: 947, top: 138, bottom: 333, weight: 24, gap: [385, 607], reserveGap: true }} wells={[[43,46,126,70],[834,46,126,70],[293,409,407,58],[848,395,126,70]]}>
    <Hills y={288} ink="#91aa91" />
    <Hills y={343} ink="#71906b" />
    <Waves y={393} ink="#c1c8ae" />
    <path fill="#191821" d="M444 231H599L542 271H428Z" />
    <Legend y={111} width={443} size={94} ink="#191821" font="script">Tennessee</Legend>
    <Legend y={37} width={187} size={21} ink="#191821" x={755}>The Volunteer State</Legend>
    <Legend y={402} width={418} size={34} ink="#191821" outline="#c1c8ae" font="serif">www.tnvacation.com</Legend>
  </SeriesPlate>;
}
