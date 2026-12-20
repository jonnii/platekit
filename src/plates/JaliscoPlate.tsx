"use client";

import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function JaliscoPlate(props: PlateProps) {
  return <MexicoPassenger {...props} jurisdiction="Jalisco" markerInk="#cf4b1b" top={131}>
    <path fill="#0cabb9" d="M340 16H444V102H340ZM570 16L645 103V17Z" />
    <path fill="#f2851b" d="M328 105L389 55L440 107ZM551 23L580 103L630 22L617 98H650L581 113Z" />
    <path fill="#191d2b" d="M361 93L381 64L391 25L413 92ZM555 29L592 97L643 20L600 111Z" />
    <rect x="340" y="451" width="328" height="29" rx="9" fill="#fa731e" />
    <Legend y={430} width={301} size={59} ink="#153b63">JALISCO</Legend>
    <Legend y={471} width={285} size={22} ink="#fff">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
    <Legend y={442} width={90} size={29} ink="#153b63" x={786}>MÉXICO</Legend>
    <Seal x={64} y={424} ink="#998866" />
  </MexicoPassenger>;
}
