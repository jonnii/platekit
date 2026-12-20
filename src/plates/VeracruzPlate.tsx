"use client";

import type { PlateProps } from "../types.js";
import MexicoPassenger from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function VeracruzPlate(props: PlateProps) {
  return <MexicoPassenger {...props} jurisdiction="Veracruz" top={128} bottom={328}>
    <rect y="0" width="1000" height="108" fill="#902535" />
    <path d="M0 99H1000" stroke="#c29a56" strokeWidth="12" />
    <path d="M315 384L362 424L405 382L444 421L473 394" stroke="#ad2930" strokeWidth="15" fill="none" />
    <Legend y={77} width={395} size={66} ink="#fff">VERACRUZ</Legend>
    <Legend y={424} width={252} size={29} ink="#72243a" x={622}>POR AMOR A VERACRUZ</Legend>
    <Legend y={464} width={365} size={22} ink="#72243a">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
    <Legend y={422} width={69} size={45} ink="#72243a" x={866}>30</Legend>
  </MexicoPassenger>;
}
