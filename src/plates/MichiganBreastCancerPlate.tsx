"use client";

import type { PlateProps } from "../types.js";
import MichiganSpecialty from "../internal/MichiganSpecialty.js";

export default function MichiganBreastCancerPlate(props: PlateProps) {
  return <MichiganSpecialty {...props} footer="EARLY DETECTION SAVES LIVES" color="#191821" width={491} size={29} start={314} end={860}>
    <path fill="#b53272" d="M109 195Q121 94 199 147L233 207L96 388L66 330Q245 123 109 195Z" />
    <path fill="#df70a2" d="M166 128Q81 148 118 237L226 390L267 327L141 184Q135 148 166 128Z" />
  </MichiganSpecialty>;
}
