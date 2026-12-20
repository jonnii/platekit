"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Hills } from "../internal/Landscape.js";

export default function SouthCarolinaTravelScPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="South Carolina" field={["#324362", "#fff6df", "#ffbb76", "#f46937"]}
    serial={{ ink: "#191821", start: 76, end: 935, top: 145, bottom: 344, weight: 24, gap: [408, 601], reserveGap: true }} wells={[[46,388,126,70],[830,388,126,70]]}>
    <Hills y={442} ink="#14285b" />
    <path fill="#122650" d="M488 402L502 184H513L523 407Z" />
    {Array.from({ length: 13 }, (_,i) => <path key={i} transform={`translate(510 219) rotate(${i*26-133})`}
      d="M0 0Q-21 -34 3 -65L7 -42L17 -54L13 -22Z" fill="#122650" />)}
    <circle cx="456" cy="151" r="31" fill="#193560" />
    <circle cx="445" cy="137" r="28" fill="#eee4dd" />
    <Legend y={92} width={534} size={76} ink="#27324e" font="serif">South Carolina</Legend>
    <Legend y={457} width={383} size={37} ink="#fff" font="serif">TRAVEL2SC.COM</Legend>
  </SeriesPlate>;
}
