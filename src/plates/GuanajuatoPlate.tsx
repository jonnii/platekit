"use client";

import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function GuanajuatoPlate(props: PlateProps) {
  return <MexicoPassenger {...props} jurisdiction="Guanajuato" ink="#142d39">
    <rect y="352" width="1000" height="156" fill="#00609b" />
    <path fill="#109bd0" d="M0 354H157L224 500H0ZM776 500L842 354H1000V500Z" />
    <Legend y={94} width={502} size={76} ink="#006495" font="serif">GUANAJUATO</Legend>
    <Legend y={428} width={629} size={56} ink="#fff" font="serif">GOBIERNO DE LA GENTE</Legend>
    <Legend y={469} width={380} size={22} ink="#fff">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
    <Seal x={83} y={407} ink="#96cad7" />
  </MexicoPassenger>;
}
