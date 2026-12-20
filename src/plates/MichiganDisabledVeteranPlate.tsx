"use client";

import type { PlateProps } from "../types.js";
import MichiganSpecialty from "../internal/MichiganSpecialty.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function MichiganDisabledVeteranPlate(props: PlateProps) {
  return <MichiganSpecialty {...props} footer="DISABLED VETERAN" color="#143c91" width={352} size={37} start={85} end={912} ink="#143c91" permanent>
    <Legend x={892} y={457} width={119} size={24} ink="#143c91">NON-EXP</Legend>
  </MichiganSpecialty>;
}
