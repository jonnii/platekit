"use client";

import MichiganSpecialty from "../internal/MichiganSpecialty.js";
import type { PlateProps } from "../types.js";

// The two spurs on the left feed into separate stems. Three open counters
// on the right give the two curved crossbars their varying thickness.
const oldEnglishD = `M65 122C107 160 165 165 218 138Q232 166 261 181
  Q252 191 252 203V319Q252 336 264 346Q219 354 195 388
  C151 352 92 352 67 410Q69 346 131 336Q143 326 143 304H127
  Q120 335 87 343Q104 327 104 306V269Q88 269 73 279Q68 279 71 273Q78 253 104 248
  V236Q87 236 74 244Q67 246 70 238Q78 219 103 215Q108 193 131 175Q83 163 65 122Z
  M132 196Q137 186 145 179L166 180Q155 189 149 199Q142 196 132 196Z
  M128 293V219Q128 211 130 205L145 207Q143 216 143 224V294H128Z
  M168 222Q168 194 178 180L207 174L221 186V222Q195 228 168 222Z
  M168 234Q194 240 221 234V267Q194 261 168 268Z
  M168 278Q194 273 221 278V330Q204 335 187 348Q166 338 143 337
  Q168 321 168 292Z`;

const teamName = "DETROIT TIGERS";
const centers = [287, 325, 363, 402, 440, 468, 496, 522, 549, 577, 605, 643, 680, 718];

export default function MichiganTigersPlate(props: PlateProps) {
  return <MichiganSpecialty {...props} series="sports">
    <path fill="#0b1b39" fillRule="evenodd" d={oldEnglishD} />
    <path fill="#0b1b39" d="M252 362H258V363.5H256V368H254V363.5H252ZM259 368V362H261L262.5 365L264 362H266V368H264.5V365L263 368H262L260.5 365V368Z" />
    <text y="453" textAnchor="middle" fill="#0a1733" fontFamily="var(--font-plate-ny, sans-serif)"
      fontSize="56">
      {Array.from(teamName, (letter, i) => (
        <tspan key={i} x={centers[i]} textLength={letter === "I" ? 15 : letter === "T" ? 32 : 36}
          lengthAdjust="spacingAndGlyphs">{letter}</tspan>
      ))}
    </text>
  </MichiganSpecialty>;
}
