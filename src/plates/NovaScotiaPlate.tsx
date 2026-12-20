"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function NovaScotiaPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Nova Scotia" field="#f1f7f7"
    serial={{ ink: "#123e82", start: 43, end: 957, top: 146, bottom: 349, weight: 25, gap: [374, 628], reserveGap: true }} wells={[[831,31,118,84]]}>
    <path d="M364 322Q510 346 649 316L598 362H428Z" fill="#185789" />
    <path d="M381 314L449 129L444 318ZM454 313L473 142L523 313ZM532 313L530 174L607 303Z" fill="#8ac5dc" stroke="#1b5183" strokeWidth="5" />
    <path d="M448 343L453 118L526 157L531 340M526 156L627 316L377 317L452 118" stroke="#235886" strokeWidth="4" fill="none" />
    <Legend y={94} width={542} size={74} ink="#123e83">NOVA SCOTIA</Legend>
    <Legend y={416} width={898} size={43} ink="#123e83">CANADA’S OCEAN PLAYGROUND</Legend>
  </SeriesPlate>;
}
