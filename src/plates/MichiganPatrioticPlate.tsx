"use client";

import type { PlateProps } from "../types.js";
import MichiganSpecialty from "../internal/MichiganSpecialty.js";
import { Flag } from "../internal/Landscape.js";

export default function MichiganPatrioticPlate(props: PlateProps) {
  return <MichiganSpecialty {...props} footer="Proud To Be An American" color="#b32227" width={501} size={35} start={314} end={860}>
    <g transform="translate(44 177) rotate(-9) scale(.24 .39)">
      <Flag />
    </g>
    <path fill="#1367a0" d="M96 166L132 112L161 121L155 147L240 134L265 193L240 191L217 234L240 380H89L76 321L142 308L76 240Z" />
    <g transform="translate(53 199) rotate(-10) scale(.17 .19)">
      <Flag />
    </g>
  </MichiganSpecialty>;
}
