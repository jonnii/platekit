"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function VirginiaDisabledVeteranPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Virginia" field="#f4f3f2"
    serial={{ ink: "#202f5d", start: 255, end: 930, top: 176, bottom: 362, weight: 23 }}
    wells={[[64,68,95,29],[841,68,95,29]]}>
    <Legend y={114} width={478} size={101} ink="#ca392b" font="serif">VIRGINIA</Legend>
    <path data-lettering="DV" fill="#d33021" fillRule="evenodd" d="M61 151H140Q164 151 164 176V224Q164 250 141 250H61Z
      M98 181V220H126V181ZM60 275H99L114 335L131 275H165L131 375H94Z" />
    <Legend y={450} width={455} size={57} weight={500} ink="#c62d22" font="serif">Disabled Veteran</Legend>
  </SeriesPlate>;
}
