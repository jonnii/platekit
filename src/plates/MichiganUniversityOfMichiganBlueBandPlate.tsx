"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function MichiganUniversityOfMichiganBlueBandPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Michigan" field="#eeefef"
    serial={{ ink: "#183e94", start: 316, end: 898, top: 155, bottom: 363, weight: 24, square: true }}
    wells={[[818,34,136,105]]}>
    <path fill="#1c50a1" d="M20 125V25H980V125Z" />
    <Legend y={101} width={483} size={92} ink="white" font="serif">MICHIGAN</Legend>
    <rect x="32" y="151" width="222" height="268" fill="#efc525" stroke="#19307e" strokeWidth="6" />
    <path fill="#202789" d="M40 206H101L144 258L184 206H245V247H229V311H245V353H157V311H179V285L144 323L110 285V311H130V353H40V311H57V247H40Z" />
    <Legend y={459} width={506} size={43} ink="#183679" font="serif">University of Michigan</Legend>
  </SeriesPlate>;
}
