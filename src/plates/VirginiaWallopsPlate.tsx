"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { Legend } from "../internal/SeriesPlate.js";
import VariantPlate, { Sticker } from "../internal/VariantPlate.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { VIRGINIA_SPECIALTY_DIES } from "../internal/virginiaSpecialtyRegistration.js";

export default function VirginiaWallopsPlate(props: PlateProps) {
  const id = useId();
  const serial = cleanRegistration(props.plate);
  const ink = "#25294b";
  return <VariantPlate {...props} jurisdiction="Virginia" background={`url(#${id}-sky)`}>
    <defs>
      <linearGradient id={`${id}-sky`} x2="0" y2="1">
        <stop stopColor="#bbc8d3" /><stop offset=".36" stopColor="#e0e5e6" /><stop offset=".55" stopColor="#c5d1de" /><stop offset="1" stopColor="#c0cedf" />
      </linearGradient>
      <linearGradient id={`${id}-water`} x2=".1" y2="1">
        <stop stopColor="#426b98" /><stop offset="1" stopColor="#123165" />
      </linearGradient>
    </defs>
    <path fill="#ecede3" opacity="0.14" d="M0 180Q99 158 169 153Q250 151 302 129Q374 158 429 150Q492 143 530 139Q565 180 642 141Q683 139 722 123Q778 130 818 151Q916 99 1000 144V161Q919 173 877 183Q808 164 760 173L642 190 502 175Q442 178 387 166Q350 163 304 174Z M152 270Q252 241 336 244Q428 262 498 250Q562 253 612 243Q673 258 753 249Q858 250 927 269Q955 260 997 266V296Q963 300 936 310Q888 309 844 299Q761 305 699 283Q627 294 579 290Q515 297 454 283Q396 317 346 291Q274 278 235 282Z M0 301Q68 326 122 353Q187 379 210 453H0Z" />
    <path d="M15 441Q95 445 200 450H983L971 481H26Z M350 457Q465 450 620 450V462H350Z" fill={`url(#${id}-water)`} stroke="#e4ecef" strokeWidth="5" />
    <path d="M6 441L11 407Q17 402 24 417L29 406 36 412 40 429 56 442 63 431 82 428 93 438 103 430 116 430 127 439 145 436 153 445 166 441 174 450 203 447 227 452 308 458 62 466 27 474Z" fill="#407d61" />
    <path d="M16 438Q34 431 47 441L42 448 24 444Z M96 442Q108 436 116 446L104 449Z" fill="#c1d4c1" />
    <g fill="#366597">
      <path d="M44 237Q25 191 37 178Q52 164 59 184Q62 198 52 229Z M47 240L53 239 56 247 44 249Z M82 163L87 159 97 160 106 153 111 155 127 146 144 147 161 157 158 162 146 163 135 167 102 173 89 171Z M153 209L188 170 211 137 219 132 214 142 193 179 165 215 162 221Z" />
      <circle cx="118" cy="300" r="75" stroke="#f1f5ef" strokeWidth="3" />
    </g>
    <ellipse cx="116" cy="298" rx="23" ry="56" transform="rotate(-38 116 298)" fill="none" stroke="#a8c3dd" strokeWidth="2.4" />
    <path d="M61 334Q83 303 124 286Q164 266 214 239Q209 254 186 271Q153 287 124 299Q96 316 49 354Z" fill="#ad484d" />
    <g fill="#d1deeb"><circle cx="88" cy="248" r="2" /><circle cx="142" cy="261" r="2" /><circle cx="137" cy="325" r="2" /><circle cx="90" cy="335" r="2" /><circle cx="72" cy="315" r="1.5" /></g>
    <Legend x={118} y={315} width={125} size={39} ink="#fff" font="serif">NASA</Legend>
    <Legend x={500} y={120} width={488} size={107} ink="#255286" font="serif">VIRGINIA</Legend>
    <Legend x={498} y={437} width={490} size={40} ink="#172234">WALLOPS FLIGHT FACILITY</Legend>
    <Registration text={serial} face={VIRGINIA_SPECIALTY_DIES} x={579} y={368} width={612}
      fontSize={Math.min(280, 2550 / Math.max(serial.length, 1))} letterSpacing={-1} textAnchor="middle"
      fill={ink} stroke="#82889d" strokeWidth={3} strokeLinejoin="round" paintOrder="stroke" fillRule="evenodd" />
    <rect x="12" y="12" width="976" height="476" rx="32" fill="none" stroke="#edf0ec" strokeWidth="5" />
    {props.registrationStickerAreas && <><Sticker x={58} y={65} width={98} height={30} color={ink} /><Sticker x={842} y={68} width={98} height={30} color={ink} /></>}
  </VariantPlate>;
}
