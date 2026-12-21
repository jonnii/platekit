"use client";

import type { PlateProps } from "../types.js";
import MichiganSpecialty from "../internal/MichiganSpecialty.js";
import { Legend } from "../internal/SeriesPlate.js";

export default function MichiganDonateLifePlate(props: PlateProps) {
  return <MichiganSpecialty {...props} series="cause" footer="Be an Organ, Eye & Tissue Donor" color="#191821" width={481} size={27}>
    <rect x="65" y="158" width="220" height="219" fill="#171719" />
    <path fill="#a3d3f2" d="M76 169H274V254Q170 231 76 254Z" />
    <path fill="#dce890" d="M76 264Q170 242 274 264V366H76Z" />
    <circle cx="147" cy="249" r="18" fill="#171719" />
    <path fill="none" stroke="#a3d3f2" strokeWidth="4" d="M130 240C153 221 172 253 151 260C134 264 132 244 144 243C153 242 155 252 147 252" />
    <Legend y={224} width={180} size={64} ink="#191821" font="condensed" weight={700} x={176}>DONATE</Legend>
    <Legend y={353} width={178} size={112} ink="#191821" font="condensed" weight={700} x={176}>LIFE</Legend>
  </MichiganSpecialty>;
}
