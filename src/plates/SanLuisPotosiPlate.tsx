"use client";

import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function SanLuisPotosiPlate(props: PlateProps) {
  return <MexicoPassenger {...props} jurisdiction="San Luis Potosí" marker="T" ink="#202533" markerInk="#72243a" top={129} bottom={328}>
    <path d="M0 480Q136 412 315 460T701 453T1000 476V500H0Z" fill="#8fbd44" />
    <path d="M342 479V414H366V382L391 351L405 382V421H447V399H467V474H482V418Q520 334 562 420V470H596V425H654V476Z" fill="#b86837" />
    <path d="M410 467V432M452 448V469M498 469V416Q514 386 535 418V471" fill="none" stroke="#532d29" strokeWidth="12" />
    <Legend y={72} width={426} size={50} ink="#538939">SAN LUIS POTOSÍ</Legend>
    <Legend y={103} width={262} size={22} ink="#3e5e18">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
    <Legend y={416} width={190} size={22} ink="#507027" x={775}>POTOSÍ PARA TODOS</Legend>
    <Seal x={94} y={421} ink="#998866" />
  </MexicoPassenger>;
}
