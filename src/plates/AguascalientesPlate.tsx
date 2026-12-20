"use client";

import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function AguascalientesPlate(props: PlateProps) {
  return <MexicoPassenger {...props} jurisdiction="Aguascalientes" marker="T" markerInk="#ae2554">
    <path d="M0 386H92L181 472L269 387H361L240 500H87Z" fill="#1199bf" />
    <path d="M95 388H187L227 428L276 381H357L229 500H189Z" fill="#193684" />
    <path d="M638 386H731L801 451L877 386H1000V470L916 425L823 500H748Z" fill="#0c9cbe" />
    <path d="M660 411L718 464L844 365H783L716 415L685 389Z" fill="#d51f6b" />
    <Legend y={70} width={344} size={48} ink="#153b63">Aguascalientes</Legend>
    <Legend y={119} width={298} size={22} ink="#153b63">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
    <Legend y={425} width={136} size={35} ink="#153b63">Gigante</Legend>
    <Legend y={464} width={157} size={44} ink="#153b63">México</Legend>
    <Seal x={65} y={451} ink="#998866" />
  </MexicoPassenger>;
}
