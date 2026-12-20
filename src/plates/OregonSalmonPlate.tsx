"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend, Stack } from "../internal/SeriesPlate.js";
import { Hills } from "../internal/Landscape.js";

export default function OregonSalmonPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Oregon" field={["#1b4159", "#639392", "#443f33"]}
    serial={{ ink: "#fff", start: 309, end: 947, top: 136, bottom: 363, weight: 25 }} wells={[[42,393,121,76],[841,393,120,76]]}>
    <Hills y={386} ink="#566149" />
    {Array.from({length: 20},(_,i)=><ellipse key={i} cx={i*53} cy={407+i*29%82} rx="44" ry="23" fill={["#768276","#464937","#9a8e6d"][i%3]} />)}
    <path d="M143 208Q284 97 469 144L651 74L619 170Q726 175 823 232L951 136L908 257L963 357L826 295Q638 372 494 367L527 439L377 360Q214 333 143 208Z" fill="#7e8549" />
    <path d="M245 221Q575 125 816 270Q394 453 245 221Z" fill="#b93e38" />
    <circle cx="224" cy="194" r="12" />
    <Stack x={106} code="SM" ink="white" />
    <Legend y={94} width={364} size={91} ink="#fff" font="serif">Oregon</Legend>
    <Legend y={454} width={272} size={56} ink="#fff">SALMON</Legend>
  </SeriesPlate>;
}
