"use client";

import type { PlateProps } from "../types.js";
import { TexasMap, TexasSheet } from "../internal/TexasSpecialty.js";
import { Legend } from "../internal/SeriesPlate.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { ANTONIO_600, type RegistrationFace } from "../internal/registrationGlyphs.js";

const tallDies: RegistrationFace = {
  id: "texas-premium",
  glyphs: {
    ...ANTONIO_600.glyphs,
    L: [361, "M50 -700H131V-74H310V0H50Z"],
    G: [350, "M298 -501H218V-557Q218 -631 175 -631Q131 -631 131 -557V-142Q131 -45 218 -75V-282H175V-352H298V-29Q244 0 175 0Q50 0 50 -143V-550Q50 -700 175 -700Q298 -700 298 -550Z"],
    H: [355, "M50 -700H131V-400H220V-700H302V0H220V-328H131V0H50Z"],
    T: [376, "M50 -700H325V-625H229V0H145V-625H50Z"],
    S: [334, "M280 -507H202V-580Q202 -632 170 -632Q136 -632 136 -560C136 -449 283 -354 283 -187V-144Q283 0 165 0Q49 0 49 -144V-203H130V-143Q130 -70 167 -70Q202 -70 202 -146V-184C202 -304 55 -403 55 -548Q55 -700 169 -700Q280 -700 280 -551Z"],
    B: [353, "M50 -700H169Q295 -700 295 -582V-462Q295 -380 216 -364Q302 -355 302 -244V-120Q302 0 175 0H50ZM129 -628V-399H162Q212 -399 212 -458V-571Q212 -628 157 -628ZM129 -329V-70H164Q218 -70 218 -130V-268Q218 -329 165 -329Z"],
    R: [346, "M50 -700H168Q294 -700 294 -566V-441Q294 -366 248 -343Q234 -336 239 -314L295 0H224L160 -324H128V0H50ZM128 -629V-394H160Q210 -394 210 -459V-568Q210 -629 158 -629Z"],
  },
};

export default function TexasBlackWhitePremiumPlate(props: PlateProps) {
  const ink = "#d9e0e7";
  return <TexasSheet {...props} premium>
    <path fill="#000" d="M163 21H939A34 34 0 0 1 973 55V441A34 34 0 0 1 939 475H163Z" />
    <path fill="#35363d" d="M94 202L106 239H144L113 262 125 298 94 275 63 298 75 262 44 239H82Z" />
    <path fill="#53555b" d="M94 255V202L82 239ZM94 255L144 239 113 262ZM94 255L125 298 94 275ZM94 255L63 298 75 262ZM94 255L44 239H82Z" />
    <TexasMap ink={ink} transform="translate(260 6) scale(.727 .77)" />
    <text x="496" y="100" fontFamily="Rockwell, Courier New, monospace" fontWeight="bold" fontSize="82" letterSpacing="8"
      textAnchor="middle" textLength="468" lengthAdjust="spacingAndGlyphs" fill={ink}>TEXAS</text>
    <Legend x={414} y={451} width={93} size={44} ink={ink} font="condensed">E S T</Legend>
    <Legend x={478} y={437} width={14} size={25} ink={ink} font="condensed">D</Legend>
    <path stroke={ink} strokeWidth="4" d="M470 443H485" />
    <Legend x={566} y={451} width={123} size={44} ink={ink} font="condensed">1 8 3 6</Legend>
    <Registration face={tallDies} text={cleanRegistration(props.plate)} x={568} y={371}
      width={745} fontSize={302} textAnchor="middle" fill={ink} fillRule="evenodd" />
  </TexasSheet>;
}
