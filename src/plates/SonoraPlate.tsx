"use client";

import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function SonoraPlate(props: PlateProps) {
  return <MexicoPassenger {...props} jurisdiction="Sonora" ink="#371b35" field="#fdf7fc" top={141} bottom={331}>
    <path fill="#632449" d="M0 438L62 388L142 375L210 394L271 406L304 478H429L441 354H452L466 477L535 500H0Z" />
    <circle cx="698" cy="414" r="53" fill="#df7a58" />
    <path d="M502 482L640 376L717 406L836 359L888 402L999 359V500H502Z" fill="#9b7391" />
    <path d="M596 478L700 411L767 384L673 484L807 411L963 457M444 422L407 410V374M455 439L482 420V395" fill="none" stroke="#4e284b" strokeWidth="12" />
    <Legend y={75} width={319} size={61} ink="#ad1843">SONORA</Legend>
    <Legend y={109} width={289} size={22} ink="#341832">TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
    <Seal x={85} y={430} ink="#cab1b1" />
  </MexicoPassenger>;
}
