"use client";

import type { PlateProps } from "../types.js";
import MexicoPassenger, { Flower } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function CoahuilaPlate(props: PlateProps) {
  return <MexicoPassenger {...props} jurisdiction="Coahuila" marker="T" markerInk="#9b1737" ink="#141818" top={133} bottom={333}>
    <path fill="none" stroke="#d73438" strokeWidth="13" d="M343 66A39 39 0 1 1 325 31" />
    <path fill="none" stroke="#3d9357" strokeWidth="10" d="M343 72A25 25 0 1 1 332 41M221 401H369M628 401H777" />
    <path d="M381 379H632L646 419H359Z" fill="#191b20" />
    <Flower x={170} y={398} ink="#c49531" />
    <Flower x={825} y={398} ink="#c49531" />
    <Legend y={89} width={459} size={61} ink="#151515">COAHUILA</Legend>
    <Legend y={411} width={212} size={32} ink="#fff">PA’ DELANTE</Legend>
    <Legend y={471} width={308} size={22} ink="#18181b">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
  </MexicoPassenger>;
}
