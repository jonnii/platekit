"use client";

import { useId } from "react";
import type { RegistrationFace } from "../internal/registrationGlyphs.js";
import { FLORIDA_SPECIALTY_DEEP_M_DIES } from "../internal/floridaSpecialtyDies.js";
import type { PlateProps } from "../types.js";
import { PLATE_SANS } from "../internal/BaselinePlate.js";
import SeriesPlate from "../internal/SeriesPlate.js";

/** Stamped letter profiles used on this specialty issue. */
const PRINTED_DIES: RegistrationFace = {
  ...FLORIDA_SPECIALTY_DEEP_M_DIES,
  glyphs: {
    ...FLORIDA_SPECIALTY_DEEP_M_DIES.glyphs,
    A: [340, "M73 -34L144 -666H191L268 -34M92 -147H250"],
    E: [340, "M268 -666H73V-34H268M73 -354H261"],
    L: [340, "M73 -666V-34H268"],
    P: [340, "M73 -34V-666H243L268 -635V-405L243 -368H73"],
    S: [340, "M268 -587V-628L245 -666H97L73 -628V-439L264 -239Q268 -234 268 -217V-73L245 -34H97L73 -73V-113"],
  },
};

const wetSand = [
  [127, 415, .65], [163, 415, 1], [201, 415, .94], [237, 407, .96], [272, 413, .98], [306, 411, .85],
  [343, 412, .91], [376, 405, 1.04], [407, 404, 1.07], [438, 408, .95], [471, 412, .82], [506, 404, 1.12],
  [545, 402, 1], [582, 410, .92], [618, 409, .94], [653, 408, .84], [686, 418, .95], [719, 414, 1.02],
  [750, 421, .8], [784, 418, .96], [818, 411, 1], [843, 407, .68],
  [413, 382, .94], [447, 375, .9], [466, 385, .68], [500, 378, .78], [538, 371, 1.04], [566, 382, 1],
  [410, 352, .75], [548, 347, .87], [560, 323, 1.02], [577, 344, .76], [416, 277, .68], [421, 239, .66],
  [555, 243, .94], [579, 246, .96], [567, 225, .88], [591, 217, .64],
];

function Beach() {
  const sand = useId();
  const water = useId();
  const foam = useId();
  const grain = useId();
  return <>
    <defs>
      <linearGradient id={sand} x2=".12" y2="1">
        <stop stopColor="#cecdb2" /><stop offset=".38" stopColor="#d4d2b9" />
        <stop offset=".69" stopColor="#c4c5ad" /><stop offset=".92" stopColor="#bebfab" />
        <stop offset="1" stopColor="#a8b3a1" />
      </linearGradient>
      <linearGradient id={water} x2="0" y2="1">
        <stop stopColor="#318fba" /><stop offset=".65" stopColor="#419ac1" /><stop offset="1" stopColor="#318eb7" />
      </linearGradient>
      <pattern id={foam} width="64" height="33" patternUnits="userSpaceOnUse">
        <path d="M2 5L5 4M11 16L15 15M8 30L10 26M17 6L19 8M22 19L26 19M27 12L30 11M34 25L37 23
          M41 4L45 4M42 14L44 17M46 29L51 28M53 17L57 14M60 7L63 9M62 25L64 25"
          stroke="#afd1d9" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity=".74" />
        <path d="M3 21L6 19M18 27L20 27M37 12L38 10M49 7L52 10M56 30L58 31"
          stroke="#d8e1d6" strokeWidth="1.8" strokeLinecap="round" fill="none" opacity=".88" />
      </pattern>
      <g id={grain} fill="#595746">
        <path d="M-15 -2L-12 -5L-10 -1L-13 1ZM-10 5L-7 4L-6 8L-10 9ZM-6 -8L-4 -5L-5 -3L-8 -3Z
          M-3 -2L1 -6L5 -5L4 -1L1 3L-3 2ZM-3 6L-1 10L-4 12L-6 9ZM5 5L10 3L12 7L10 11L6 9Z
          M10 -7L14 -8L17 -4L14 -1L10 -2ZM-18 5L-16 3L-14 7L-17 10ZM3 -11L6 -9L3 -6L0 -9Z
          M17 3L20 2L22 5L19 7ZM14 9L16 10L14 13L11 11ZM-1 14L2 13L3 17L-1 17Z" />
        <path d="M-21 -5L-19 -8L-17 -5L-19 -3ZM-10 -12L-8 -11L-9 -8L-12 -9ZM21 -3L24 -4L25 -1L22 0Z
          M7 13L8 16L6 18L4 15Z" fill="#7d7962" />
      </g>
    </defs>
    <rect width="1000" height="500" fill={`url(#${sand})`} />
    <path d="M0 0H1000V106Q974 105 942 121Q901 146 878 160Q848 181 808 176
      Q761 168 719 166Q666 166 635 177Q608 192 575 179Q543 160 518 165Q499 168 483 183
      Q456 187 435 163Q415 143 393 155Q372 168 353 172Q323 185 285 174Q248 161 211 166
      Q174 175 143 151Q100 127 56 123L0 110Z" fill={`url(#${water})`} />
    <path d="M0 86L55 93L107 100L148 114L203 111L246 123L287 136L332 128L378 119L426 119
      L455 141L480 147L519 137L560 135L605 146L644 136L695 139L740 131L789 142L824 146L876 139
      L916 113L952 99L1000 82V104Q974 106 943 119Q912 135 869 156Q846 174 810 171L733 160L680 160
      Q650 162 630 173Q600 187 575 173Q544 156 518 161Q498 168 483 178Q459 182 436 159
      Q414 140 394 150Q371 165 350 169Q316 181 286 169L249 161Q228 154 212 160Q178 168 145 146
      Q95 121 49 116L0 107Z" fill={`url(#${foam})`} opacity=".74" />
    <path fill="#b9b8a0" opacity=".46" d="M77 421Q169 398 269 401Q340 395 386 388Q441 365 485 370
      Q531 359 582 382Q651 401 727 404Q788 408 859 398Q832 437 759 433Q697 423 627 429
      Q555 410 470 422L346 425Q286 437 227 430Z" />
    <path fill="#6e6954" opacity=".62" d="M149 411Q177 403 213 410L238 406L255 412L290 411L307 416
      L336 407L369 410L384 396L404 404L434 393L472 404L505 394L538 398L559 394L591 405L611 403
      L629 408L671 405L688 416L713 409L729 418L757 413L787 418L824 409L846 409L841 415L810 420
      L778 423L759 420L729 426L693 423L671 415L635 418L597 414L578 418L554 405L516 411L480 419
      L448 414L413 416L380 417L340 417L303 423L273 418L243 419L215 415L174 419Z" />
    {wetSand.map(([x, y, size], index) => <use key={`${x}-${y}`} href={`#${grain}`}
      transform={`translate(${x} ${y}) rotate(${index * 47 % 85 - 42}) scale(${size})`}
      opacity={index < 22 ? .83 : .68} />)}
  </>;
}

function Hatchlings() {
  const shell = useId();
  return <>
    <defs>
      <linearGradient id={shell} x1=".22" x2=".86" y2="1">
        <stop stopColor="#696952" /><stop offset=".47" stopColor="#494b37" />
        <stop offset="1" stopColor="#36392d" />
      </linearGradient>
    </defs>
    {/* A smaller hatchling and the broken sand around its flippers. */}
    <path fill="#686550" d="M554 239L548 229L554 226L560 229L565 223L570 225L575 214L583 213L586 218
      L580 226L585 227L592 226L597 231L601 236L593 233L584 234L582 244L577 250L570 249L565 254
      L560 251L560 245L554 247L548 245Z" />
    <path fill="none" stroke="#979078" strokeWidth="1.9" d="M561 234L571 229L581 232L576 242L567 246Z" />
    {/* The foreground hatchling turns toward the breaking wave. */}
    <path fill="#4a4b38" stroke="#6f6d51" strokeWidth="2" d="M470 243Q454 237 444 224Q438 211 430 197
      Q421 185 410 181Q406 179 410 175Q431 173 447 181Q463 189 471 204Q478 216 480 230Z" />
    <path fill="#424634" d="M506 256Q531 251 552 256Q578 258 591 276Q596 286 601 309Q592 299 579 295
      Q561 286 540 286L510 280Z" />
    <path fill="#464735" d="M450 316Q433 327 420 333L398 334L396 325L399 316Q392 309 401 302L412 298
      L419 301L428 291L447 298ZM474 338Q486 335 496 344Q503 352 506 365L493 370L483 365L473 367
      L467 356L458 353Z" />
    <path fill="#585945" d="M482 242Q488 227 493 209Q499 195 513 188L535 179L538 186L536 197
      Q542 210 533 221L525 226L517 245L506 253Z" />
    <path fill="#393c2f" d="M520 198Q528 190 532 197L530 207L522 214L516 219L516 209Z" />
    <path d="M501 210L511 200L516 202M514 223L522 221M527 192L532 190" fill="none"
      stroke="#868369" strokeWidth="2.4" strokeLinecap="round" />
    <path fill={`url(#${shell})`} stroke="#62644a" strokeWidth="3" d="M480 229Q496 227 511 242
      Q526 257 527 273Q523 297 513 315Q503 336 483 347Q464 359 444 351Q426 352 420 336
      Q413 322 423 302Q425 277 442 256Q455 239 480 229Z" />
    <g fill="none" stroke="#858568" strokeWidth="2.3" strokeLinejoin="round">
      <path d="M479 239L489 243L489 255L478 264L467 254L470 245Z
        M478 265L489 257L500 264L497 281L484 290L474 281Z
        M484 291L496 283L503 292L496 307L483 317L472 309L475 300Z
        M483 318L496 310L497 319L484 333L472 338L464 331L473 318Z
        M470 246L454 251L447 263L452 274L468 264L469 255Z
        M452 275L468 265L474 281L468 294L453 302L444 292Z
        M444 293L453 302L469 296L473 308L459 320L444 323L438 315Z
        M441 325L455 322L468 314L471 318L462 331L449 339L434 336Z
        M489 244L503 249L514 263L509 273L500 264L491 255Z
        M500 283L509 274L519 282L514 297L504 302L504 292Z
        M504 305L516 298L510 313L500 326L497 318Z" />
      <path d="M441 257L437 271L432 285L428 298L425 312L427 326L431 339L445 345L460 345L473 342L488 336
        M454 247L464 241L476 235M503 242L510 247L518 256L522 269" stroke="#a09b7b" opacity=".75" />
    </g>
    <path d="M432 185L443 190L447 197M447 200L453 204L458 215M458 219L465 226M547 266L554 270L564 270
      M565 275L574 279L585 286M406 310L413 309L416 304M480 352L487 355L496 359" fill="none"
      stroke="#73745d" strokeWidth="2.6" strokeLinecap="round" />
  </>;
}

export default function FloridaSeaTurtlesPlate(props: PlateProps) {
  const scene = useId();
  return <SeriesPlate {...props} jurisdiction="Florida" field="#b4c2bc"
    serial={{ stampedFace: PRINTED_DIES, ink: "#252723", start: 62, end: 938, top: 157, bottom: 376, weight: 21, reserveGap: true, gap: [391, 621], square: true }}
    wells={[[831,59,118,45]]}>
    <defs><clipPath id={scene}><rect x="16" y="15" width="968" height="470" rx="19" /></clipPath></defs>
    <g clipPath={`url(#${scene})`}>
      <Beach />
      <Hatchlings />
    </g>
    <g fill="#19323b" textAnchor="middle" fontFamily={PLATE_SANS} fontWeight="850">
      <text x="496" y="74" fontSize="56" textLength="393" lengthAdjust="spacing">FLORIDA</text>
      <text x="498" y="469" fontSize="30" textLength="429" lengthAdjust="spacingAndGlyphs"
        letterSpacing="3.1">HELPING SEA TURTLES SURVIVE</text>
    </g>
  </SeriesPlate>;
}
