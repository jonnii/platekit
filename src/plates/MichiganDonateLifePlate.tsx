"use client";

import type { PlateProps } from "../types.js";
import MichiganSpecialty from "../internal/MichiganSpecialty.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function MichiganDonateLifePlate(props: PlateProps) {
  return <MichiganSpecialty {...props} footer="Be an Organ, Eye & Tissue Donor" color="#191821" width={481} size={27} start={314} end={860}>
    <rect x="56" y="158" width="224" height="206" fill="#191821" rx="0" />
    <rect x="69" y="169" width="198" height="76" fill="#a3c7d7" rx="0" />
    <rect x="69" y="258" width="198" height="95" fill="#b8c858" rx="0" />
    <Legend y={232} width={172} size={62} ink="#191821" font="condensed" x={168}>DONATE</Legend>
    <Legend y={339} width={168} size={95} ink="#191821" font="condensed" x={168}>LIFE</Legend>
  </MichiganSpecialty>;
}
