"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Pine } from "../internal/BaselinePlate.js";

export default function MichiganSpectacularPeninsulasPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Michigan" field={["#fdfdf9", "#49bd8d", "#e4eae9", "#f2f3f4", "#deebf3"]}
    serial={{ ink: "#282926", start: 68, end: 933, top: 139, bottom: 362, weight: 30 }} wells={[[837,28,126,89]]}>
    <path d="M0 0H1000V59L809 84L672 44L543 100L419 80L330 96L137 49L42 77L0 52Z" fill="white" />
    <path fill="#16804c" d="M62 95V53H80V64H87V43H103V55H129V85H146V38H158V23H169V94H204V55H224V30H242V103H259V76H288V123H63Z" />
    {[31,59,249,754,785,846,876,923,950].map(x => <Pine key={x} x={x} y={34+x%35} size={42+x%41} fill="#177437" />)}
    <path fill="#98c8eb" d="M0 422Q254 473 381 434T757 450L1000 459V500H0Z" />
    <path d="M0 458Q222 505 415 465T821 463L1000 472V500H0Z" fill="#0e77b9" />
    <g stroke="#79bce9" fill="none" strokeWidth="5">
      <path d="M302 453H717M420 466V381M444 466V381M535 467V381M558 467V381M289 438Q359 438 432 387Q492 443 547 387Q635 444 718 440" />
    </g>
    <Legend y={111} width={441} size={75} ink="#1f241e" font="serif">MICHIGAN</Legend>
    <Legend y={426} width={305} size={39} ink="#31516c" font="script" x={809}>Spectacular Peninsulas</Legend>
  </SeriesPlate>;
}
