"use client";

import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function TamaulipasPlate(props: PlateProps) {
  return <MexicoPassenger {...props} jurisdiction="Tamaulipas" top={135} bottom={344}>
    <path fill="#c91b24" d="M174 375H1000V500H321Z" />
    <path fill="#c8ac6f" d="M0 372H90L241 500H0Z" />
    <Legend y={79} width={395} size={61} ink="#c51c25">Tamaulipas</Legend>
    <Legend y={109} width={115} size={25} ink="#153b63">MÉXICO</Legend>
    <Legend y={443} width={443} size={22} ink="#fff">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
    <Seal x={74} y={425} ink="#f3e0b8" />
  </MexicoPassenger>;
}
