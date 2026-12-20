"use client";

import type { PlateProps } from "../types.js";
import MichiganSpecialty from "../internal/MichiganSpecialty.js";
import { Legend } from "../internal/SeriesPlate.js";
import { Lighthouse } from "../internal/Coastal.js";

export default function MichiganLighthousesPlate(props: PlateProps) {
  return <MichiganSpecialty {...props} footer="PRESERVE MICHIGAN LIGHTHOUSES" color="#152a54" width={456} size={26} start={314} end={860}>
    <circle cx="164" cy="234" r="113" fill="#184681" />
    <circle cx="164" cy="234" r="103" fill="#fffcf3" />
    <rect x="64" y="198" width="200" height="92" fill="#da2830" rx="0" />
    <Lighthouse x={164} y={132} size={0.8} color="#152a54" />
    <Legend y={364} width={179} size={27} ink="#153b83" x={163}>SAVE OUR</Legend>
    <Legend y={403} width={180} size={36} ink="#b32227" x={163}>LIGHTS</Legend>
  </MichiganSpecialty>;
}
