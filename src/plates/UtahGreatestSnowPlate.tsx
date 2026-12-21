"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { ROUNDED_DIES } from "../internal/StampedSerial.js";
import type { RegistrationFace } from "../internal/registrationGlyphs.js";

const snowDies: RegistrationFace = {
  id: "utah-snow",
  glyphs: {
    ...ROUNDED_DIES.glyphs,
    D: [382, "M85 -657H239Q294 -657 294 -596V-106Q294 -43 239 -43H85M106 -650V-50"],
    0: [382, "M85 -549C85 -696 297 -696 297 -549V-153C297 -4 85 -4 85 -153Z"],
    6: [382, "M293 -657Q84 -456 84 -151C84 -6 297 -6 297 -151V-209C297 -354 85 -354 85 -209"],
    9: [382, "M90 -43Q298 -244 298 -549C298 -694 85 -694 85 -549V-491C85 -346 297 -346 297 -491"],
    B: [382, "M84 -657H237Q294 -657 294 -596V-426Q294 -350 226 -350H106M106 -650V-43H237Q294 -43 294 -106V-274Q294 -350 226 -350M84 -43H108"],
    V: [382, "M85 -657L180 -43H202L297 -657"],
  },
};

export default function UtahGreatestSnowPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Utah" field={["#e9e7e4", "#d6d9e7", "#e7e9f0", "#e9e9ec"]}
    serial={{ ink: "#152a54", start: 66, end: 943, top: 174, bottom: 406, weight: 30, stampedFace: snowDies, gap: [441, 568], reserveGap: true }} wells={[[43,46,126,70],[834,46,126,70]]}>
    <path fill="#9e3e13" d="M25 157V42Q25 16 50 16H948Q977 16 977 48V157H731Q498 94 281 154Z" />
    <g fill="none" stroke="#c56727" strokeWidth="7" opacity=".41">
      {[187,256,704,794].map(x => <path key={x} transform={`translate(${x})`} d="M0 63L16 79L31 61L48 77L63 60M2 89L17 105L32 90L47 105L63 88M30 116V144M49 30V57" />)}
    </g>
    <path fill="#838fae" opacity="0.42" d="M31 197L104 164L144 185L188 169L231 197L309 153L345 173L373 158L407 180L452 153L500 194L559 157L583 177L614 159L654 183L710 156L784 188L817 161L852 180L905 169L974 204V286L793 235L667 246L478 224L301 268L30 235Z" />
    <path fill="#eeedef" d="M23 201L108 166L66 197L129 183L176 203L232 196L309 153L277 206L343 177L363 185L407 181L453 154L434 193L473 184L498 194L559 158L529 198L572 175L596 190L620 162L667 208L711 157L740 212L817 162L787 205L854 181L839 210L905 169L966 202V217L906 194L882 229L786 215L674 252L590 215L507 245L436 222L361 239L238 217L136 211L26 228Z" />
    <g fill="#7483aa">
      <path d="M516 245Q499 228 515 218Q532 206 546 226L553 241L526 262Z" />
      <path d="M487 268L512 252L529 267L558 255L602 283L611 314L577 287L551 281L537 314L547 335L523 365L440 422L382 423L444 369L475 338L449 328L405 360L418 335L460 299Z" />
      <path d="M470 300L497 320L527 306L540 339L506 352L462 399L426 402L468 361L489 341L459 329Z" fill="#a2acc7" />
      <path d="M398 271L446 253L484 274L467 293L437 268Z" />
      <path d="M399 263L323 354M593 288L719 395M318 420L576 449L864 466M382 409L764 451" fill="none" stroke="#8a9bbb" strokeWidth="5" />
    </g>
    <rect x="14" y="14" width="972" height="472" rx="35" fill="none" stroke="#e6e2e0" strokeWidth="11" />
    <Legend y={116} width={328} size={100} font="serif" ink="#e9e5e1" outline="#201a1a">UTAH</Legend>
    <Legend y={151} width={273} size={17} ink="#1a2537">LIFE ELEVATED</Legend>
    <Legend y={455} width={528} size={23} ink="#152a54" font="sans">GREATEST SNOW ON EARTH</Legend>
  </SeriesPlate>;
}
