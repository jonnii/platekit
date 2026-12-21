"use client";

import type { PlateProps } from "../types.js";
import MichiganSpecialty from "../internal/MichiganSpecialty.js";
import { Anchor } from "../internal/Landscape.js";

export default function MichiganNavyVeteranPlate(props: PlateProps) {
  return <MichiganSpecialty {...props} series="veteran" footer="VETERAN" color="#223957">
    <g transform="translate(183 275)">
      <circle r="107" fill="#183359" stroke="#b59a55" strokeWidth="10" strokeDasharray="4 2" />
      <circle r="78" fill="#fbf7e9" stroke="#bc9a5d" strokeWidth="4" />
      <Anchor x={0} y={4} size={119} ink="#645743" />
      <path d="M-11 11L-50 -8L-59 -43L-12 -14L0 -28L16 -13L58 -42L49 -7L10 12Z" fill="#cdbe9b" stroke="#554f40" strokeWidth="4" />
      <path d="M-17 -6H17V22L0 35L-17 22Z" fill="#b02d37" />
      <path d="M-17 -6H17V6H-17Z" fill="#183359" />
      <path d="M-49 44Q0 59 49 44" stroke="#c99e44" strokeWidth="8" fill="none" />
      <g fill="white" fontFamily="serif" fontSize="14" textAnchor="middle" fontWeight="bold">
        {Array.from("DEPARTMENT OF THE NAVY", (letter, i) =>
          <text key={i} y="-84" transform={`rotate(${i * 8.5 - 89.25})`}>{letter}</text>)}
        {Array.from("UNITED STATES OF AMERICA", (letter, i) =>
          <text key={i} y="95" transform={`rotate(${85.1 - i * 7.4})`}>{letter}</text>)}
      </g>
    </g>
  </MichiganSpecialty>;
}
