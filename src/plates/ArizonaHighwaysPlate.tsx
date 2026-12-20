"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function ArizonaHighwaysPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Arizona" field={["#53428d", "#963c73", "#ef7b68", "#fed084", "#231b30"]}
    serial={{ ink: "#fdf4db", start: 96, end: 888, top: 161, bottom: 363, weight: 25 }} wells={[[839,26,130,98]]}>
    <path fill="#141222" d="M0 443Q330 411 590 432T1000 418V500H0Z" />
    {[85,212,419,586,775,922].map((x,i) =>
      <path key={x} transform={`translate(${x} 450) scale(${[.16,.85,.35,.26,.94,.43][i]})`} d="M-13 0V-200Q-65 -199 -65 -236V-317Q-54 -338 -43 -317V-250Q-43 -228 -13 -229V-406Q0 -432 13 -406V-291Q43 -291 43 -334V-354Q54 -372 65 -354V-319Q65 -264 13 -262V0Z" fill="#15132b" />)}
    <Legend y={95} width={485} size={77} ink="#fff">ARIZONA</Legend>
    <Legend y={466} width={418} size={29} ink="#fff">ARIZONA HIGHWAYS MAGAZINE</Legend>
  </SeriesPlate>;
}
