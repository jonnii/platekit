"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Hills, Waves } from "../internal/Landscape.js";

export default function UtahCentennialPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Utah" field={["#0075b9", "#c7e3f9", "#ffcd8f", "#ea9473"]}
    serial={{ ink: "#152a54", start: 63, end: 932, top: 191, bottom: 377, weight: 24, gap: [406, 615], reserveGap: true }} wells={[[80,61,202,118]]}>
    <Hills y={239} ink="#f7e0c0" />
    <Waves y={341} ink="#db8062" />
    <path fill="#c73e32" d="M354 416L446 349L501 114L618 27L742 67L798 148L861 381L707 409L694 162L621 112L555 173L516 309L566 429Z" />
    <path fill="#f5836c" d="M378 407L480 330L504 171L575 107L575 51L718 31L676 73L720 118L675 122L617 92L539 167L502 289L547 405Z" />
    <Legend y={94} width={240} size={84} ink="#152a54" font="sans">UTAH</Legend>
    <Legend y={468} width={849} size={48} ink="#152a54" font="serif">1896     CENTENNIAL     1996</Legend>
  </SeriesPlate>;
}
