"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { Star, PLATE_SERIF } from "../internal/BaselinePlate.js";
import VariantPlate, { Sticker } from "../internal/VariantPlate.js";
import Registration, { cleanRegistration } from "../internal/Registration.js";
import { BEBAS_NEUE_400, type RegistrationFace } from "../internal/registrationGlyphs.js";

const independenceDies: RegistrationFace = { id: "georgia-america-250", glyphs: {
  ...BEBAS_NEUE_400.glyphs,
  A: [361, "M31 0L143 -700H217L326 0H237L213 -191H147L123 0Z M158 -288H202L181 -452Z"],
  B: [361, "M30 -700H164C274 -700 324 -640 324 -514Q324 -405 266 -377C323 -350 333 -279 333 -183C333 -62 283 0 165 0H30Z M116 -322V-81H170Q241 -81 241 -195Q241 -322 170 -322Z M116 -404H167Q233 -404 233 -512Q233 -619 173 -619H116Z"],
  C: [361, "M326 -548H238Q224 -617 190 -617C146 -617 126 -561 126 -353C126 -151 146 -88 190 -88Q228 -88 238 -172H327C312 -58 261 1 187 1C61 1 28 -127 28 -351C28 -575 68 -702 189 -702Q300 -702 326 -548Z"],
  1: [361, "M96 -651Q143 -657 171 -700H238V0H147V-605H96Z"],
  2: [361, "M32 -515C35 -623 92 -702 177 -702C269 -702 319 -631 319 -535C319 -439 268 -347 208 -251Q145 -149 121 -83H310V0H25V-43C27 -168 96 -279 151 -376C198 -460 228 -512 228 -553Q228 -609 180 -609Q132 -609 124 -515Z"],
  3: [361, "M32 -548C47 -640 103 -701 186 -701C272 -701 322 -641 322 -530Q322 -423 262 -383Q328 -345 328 -213C328 -81 274 1 181 1C92 1 31 -66 28 -171H115Q124 -87 179 -87Q239 -87 239 -221Q239 -328 163 -329H136V-421H161Q232 -421 232 -526Q232 -612 181 -612Q133 -612 123 -548Z"],
}};

export default function GeorgiaAmerica250Plate(props: PlateProps) {
  const paper = useId();
  const serial = cleanRegistration(props.plate);
  return <VariantPlate {...props} jurisdiction="Georgia" background={`url(#${paper})`}>
    <defs>
      <linearGradient id={paper} x2="1" y2=".1">
        <stop stopColor="#eedabd" /><stop offset=".43" stopColor="#f5e8d3" /><stop offset="1" stopColor="#f8eedf" />
      </linearGradient>
    </defs>
    <path fill="#dabc92" opacity=".21" d="M6 14H228L217 37 206 30 208 63 174 79 169 109 148 99 110 122 100 96 81 104 78 81 68 64 24 70 6 57Z M30 444L70 434 91 447 94 481 123 490H28Z M768 104L804 95 831 100 889 86 884 111Z" />
    <g opacity=".49">
      <path fill="#596197" d="M0 115H164L66 335L0 290Z" />
      {[[13,151,25],[49,128,20],[62,170,22],[105,151,23],[139,129,19],[15,183,24],[83,127,19],[23,218,23]].map(([x,y,size]) =>
        <Star key={`${x}-${y}`} x={x} y={y} size={size} fill="#fff0c5" />)}
      <path fill="#d24e49" d="M160 131Q196 152 254 182Q348 236 408 296L387 319Q335 271 235 214Q196 193 157 172Z" />
      <path fill="#c94c44" fillOpacity=".73" d="M136 200Q208 235 287 289Q356 333 415 381L386 392Q321 353 257 318Q185 269 123 244Z" />
      <path fill="#cf635b" fillOpacity=".44" d="M6 319Q44 325 71 355Q136 390 203 422Q270 450 327 491L280 491Q210 458 160 445Q81 415 54 379Q34 359 0 356Z M0 413Q44 429 97 459L133 491H80Q56 469 0 462Z" />
    </g>
    <path fill="#092951" d="M33 164L142 162L130 176 133 181 146 192 148 204 160 213 171 231 189 239 191 249 208 260 208 271 225 288 227 304 238 321 224 339 214 351 205 374 212 388 187 390 185 408 171 405 169 397 74 390 59 378 55 362 58 351 53 340 58 328 53 312 56 298 50 278 44 239Z" />
    <text x="128" y="336" fontSize="77" fontFamily={PLATE_SERIF} fontStyle="italic" fill="#fff9f2" textAnchor="middle">1776</text>
    {[[159,204],[149,233],[187,246],[206,288],[229,320],[211,334],[211,367]].map(([x,y]) =>
      <Star key={y} x={x} y={y} size={29} fill="#bb1734" />)}
    <path stroke="#146189" strokeWidth="9" d="M0 10H1000" />
    <path stroke="#ba2028" strokeWidth="8" d="M0 117H1000" />
    <g fill="#190e09" fontFamily={PLATE_SERIF} textAnchor="middle">
      <text x="500" y="70" fontSize="77" textLength="349" lengthAdjust="spacingAndGlyphs">GEORGIA</text>
      <text x="500" y="102" fontSize="30" fontWeight="bold" textLength="516" lengthAdjust="spacingAndGlyphs">250 Year Anniversary Revolutionary War</text>
    </g>
    <Registration text={serial} face={independenceDies} x={610} y={373} width={735}
      fontSize={Math.min(344, 2510 / Math.max(1, serial.length))}
      textAnchor="middle" fill="#170b08" fillRule="evenodd" />
    {props.registrationStickerAreas && <><Sticker x={292} y={405} width={416} /><Sticker x={847} y={406} width={74} height={56} /></>}
  </VariantPlate>;
}
