"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Hills } from "../internal/Landscape.js";

export default function MarylandAgriculturePlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Maryland" field={["#e05b33", "#ffb838", "#ffce42", "#f6d653"]}
    serial={{ ink: "#19191e", start: 56, end: 941, top: 146, bottom: 345, weight: 23 }} wells={[[37,39,118,91],[830,39,121,91]]}>
    <Hills y={456} ink="#809556" />
    <path fill="#d52831" stroke="#fff" strokeWidth="5" d="M86 406L177 373L242 409L347 370L423 400L558 409V466H82Z" />
    <path fill="#283746" d="M150 422H178V465H150ZM299 412H321V434H299ZM370 421H410V466H370ZM480 427H499V443H480Z" />
    <Legend y={102} width={392} size={92} ink="#ffe227" font="script" outline="#302118">Maryland</Legend>
    <Legend y={408} width={244} size={43} ink="#ffe728" x={780} outline="#443224">Our Farms</Legend>
    <Legend y={453} width={259} size={42} ink="#ffe728" x={827} outline="#443224">Our Future</Legend>
  </SeriesPlate>;
}
