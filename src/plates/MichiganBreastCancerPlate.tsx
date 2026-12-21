"use client";

import type { PlateProps } from "../types.js";
import MichiganSpecialty from "../internal/MichiganSpecialty.js";

export default function MichiganBreastCancerPlate(props: PlateProps) {
  return <MichiganSpecialty {...props} series="cause" footer="EARLY DETECTION SAVES LIVES" color="#191821" width={491} size={29}>
    <path fill="#ce3986" d="M129 195Q144 144 172 145Q201 145 212 194Q169 163 129 195Z" />
    <path fill="#d54388" d="M103 346Q176 263 198 158Q222 187 220 217Q216 300 120 396Z" />
    <path fill="#af316c" d="M143 286L174 331L166 342Z" />
    <path fill="#df679a" d="M144 158Q149 190 172 239Q200 297 241 345L223 396Q126 296 124 216Q124 189 144 158Z" />
  </MichiganSpecialty>;
}
