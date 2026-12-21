"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { PLATE_SANS } from "../internal/BaselinePlate.js";
import { TracedLettering } from "../internal/Lettering.js";
import { FLORIDA_SPECIALTY_DIES } from "../internal/floridaSpecialtyDies.js";
import SeriesPlate from "../internal/SeriesPlate.js";

// Coreopsis signature from the pinned reference crop, normalized to plate units.
const coreopsisSignature = [{ d: `M 31.3 11.9 C 26.9 12.7, 24.5 14.6, 20 21.3 C 17.9 24.3, 16.9 25, 13.5 25.2 C 9.2 25.5, 8.4 27.2, 12.2 28
  C 14.1 28.5, 14.5 29.2, 14.5 32.5 C 14.5 35.7, 15 36.7, 17 37.7 C 20 39.2, 25 39.4, 25 38 C 25 37.5, 25.6
  37, 26.4 37 C 27.2 37, 28.8 35.8, 29.9 34.4 C 32.1 31.7, 32 31.6, 33.4 36.3 C 34.1 38.5, 40 37.1, 41.2
  34.5 C 42.4 31.8, 50.6 27.6, 51.6 29.1 C 52 29.7, 51.7 30.5, 51.1 30.9 C 50.5 31.3, 49.7 33.3, 49.3 35.3
  C 48.8 38.5, 49 39, 50.7 39 C 51.7 39, 53 38.6, 53.6 38.1 C 54.8 36.9, 72.1 36.3, 73.8 37.3 C 75.7 38.5,
  78.5 37.3, 82.4 33.4 C 87.9 27.9, 90.2 29.4, 85.5 35.6 C 84.1 37.4, 83 39.3, 83 39.9 C 83 40.5, 81.7
  42.4, 80.1 44.2 C 76.8 48, 74.9 56, 77.2 56 C 80.9 56, 90 42.4, 90 36.9 C 90 35, 92.4 34.3, 93.4 35.9 C
  94.4 37.5, 110.2 37.8, 115 36.4 C 119 35.2, 119.6 35.2, 120.7 36.7 C 122 38.4, 127.1 37.6, 132.2 34.9 C
  133.5 34.3, 134 34.6, 134.5 36 C 134.9 37.1, 135.5 38, 136 38 C 138.6 38, 142.2 35.7, 143 33.5 C 143.6
  32, 144.7 31, 145.9 31 C 148.7 31, 149.4 29.3, 147.1 28 C 145.9 27.4, 145.3 26.4, 145.6 25.5 C 147.1
  21.8, 144.5 22.2, 139.7 26.5 C 131.3 33.8, 131.1 34, 128.7 34 C 125.2 34, 124.8 33, 127 30 C 129.5 26.5,
  129.5 26, 127 26 C 125.8 26, 123.6 27.4, 122 29 C 117.5 33.7, 114.1 32.3, 118 27.3 C 119.5 25.3, 119.8
  24.4, 118.9 23.6 C 118.1 22.8, 117.6 22.9, 117.3 23.8 C 117 24.4, 116 25, 115 25 C 114 25, 112.8 25.5,
  112.5 26.1 C 112.1 26.6, 110.7 27.5, 109.4 28 C 106.7 29, 106.1 31, 108.5 31 C 109.3 31, 110 31.7, 110
  32.5 C 110 34.4, 108.6 34.4, 107 32.5 C 105.4 30.6, 103.4 30.6, 102.6 32.6 C 102.3 33.4, 101.5 33.8,
  100.9 33.5 C 100.3 33.1, 100.1 32.1, 100.4 31.3 C 101.2 29.3, 99.3 27, 97.4 27.7 C 95.6 28.4, 95.6 27.5,
  97.5 24.6 C 99.2 22, 98.6 19, 96.3 19 C 95.5 19, 94.6 19.9, 94.3 20.9 C 94 22, 92.3 23.6, 90.5 24.4 C
  88.7 25.3, 87 26.6, 86.7 27.3 C 86.4 28.1, 85.7 27.9, 84.7 26.5 C 83.2 24.5, 83.1 24.5, 79.6 26.4 C 77.6
  27.5, 76 28.7, 76 29.1 C 76 29.5, 74.7 30.1, 73.1 30.5 C 71.5 30.8, 69.9 31.8, 69.6 32.6 C 69 34.2, 66
  34.5, 66 32.9 C 66 32.3, 66.9 31.6, 68 31.3 C 70.4 30.7, 71.7 27.1, 69.9 25.9 C 68.3 25, 65.1 26.8, 60.9
  31.1 C 59.3 32.7, 57.4 34, 56.5 34 C 54.5 34, 54.6 33.5, 57.1 30.1 C 59.1 27.4, 59.1 27.1, 57.6 24.1 C
  56.2 21.4, 55.6 21.1, 54 22 C 52.9 22.6, 52 23.5, 52 24 C 52 25.5, 45.7 26.9, 44.2 25.7 C 43.3 25, 41.8
  25.3, 39.1 26.8 C 37 28, 34.2 29, 32.9 29 C 31.5 29, 29.1 30.5, 27.1 32.5 C 23.2 36.5, 21.6 36.6, 21.2
  32.6 C 20.8 29.6, 22.9 26.6, 27 24.5 C 31 22.4, 39 14.6, 39 12.7 C 39 10.9, 38.2 10.8, 31.3 11.9 M 28.8
  16.3 C 26 20.6, 25.8 22.1, 28.2 20.7 C 32 18.6, 34.2 16.2, 33.5 15.1 C 32.5 13.3, 30.3 13.8, 28.8 16.3 M
  126.5 20 C 125.3 22, 128.7 24.7, 130.8 23.4 C 131.7 22.8, 132.5 21.7, 132.5 20.9 C 132.5 19.2, 127.5
  18.5, 126.5 20` }];

const grassClumps = [
  [16, 482, 1, -9], [65, 481, 1.1, 8], [119, 484, .88, -2], [169, 481, 1.19, -12], [224, 482, .98, 6],
  [279, 482, 1.09, -5], [332, 481, 1.27, 1], [381, 482, .92, -11], [439, 480, 1.05, 8],
  [499, 486, .95, -11], [544, 484, .85, 12], [603, 484, 1.06, -5], [654, 482, 1.15, 8],
  [703, 485, .99, -2], [747, 482, 1.17, 9], [798, 481, .98, -10], [853, 482, 1.2, 5],
  [910, 482, 1.09, -3], [965, 482, 1.16, 11], [1007, 481, .96, -7],
];
const pinkPetals = [
  [-142, .87, 1.03], [-114, .89, .98], [-83, .8, 1], [-55, .89, .86],
  [-28, .83, .95], [2, .76, .99], [22, .78, .82], [58, 1.02, 1],
  [82, .96, .9], [109, .97, .87], [136, .98, .97], [161, .88, .97], [187, .92, 1],
];
const goldPetals = [
  [-169, 1.08, .84], [-145, 1.11, .9], [-116, 1.1, .93], [-83, .96, 1.05],
  [-57, 1.12, 1], [-21, .92, .95], [11, 1.05, .93], [53, .97, 1.13], [78, 1.15, 1.05],
  [109, 1.08, 1.2], [144, 1.03, 1], [169, .98, .91],
];

function Meadow() {
  const sky = useId();
  const cloud = useId();
  const green = useId();
  const grass = useId();
  return <>
    <defs>
      <linearGradient id={sky} x1=".27" x2=".56" y2="1">
        <stop stopColor="#94cbd6" /><stop offset=".61" stopColor="#9bced9" /><stop offset="1" stopColor="#b1d5d5" />
      </linearGradient>
      <linearGradient id={cloud} x2="0" y2="1">
        <stop stopColor="#d0d8d1" /><stop offset=".62" stopColor="#dae0d6" /><stop offset="1" stopColor="#cad9c8" />
      </linearGradient>
      <linearGradient id={green} x2="0" y2="1">
        <stop stopColor="#afc5a8" stopOpacity="0" /><stop offset=".36" stopColor="#a2bda0" stopOpacity=".61" />
        <stop offset=".71" stopColor="#a3bda0" stopOpacity=".9" />
        <stop offset="1" stopColor="#a6ba9b" />
      </linearGradient>
      <g id={grass}>
        <path fill="#9eb999" d="M-49 0Q-43 -35 -52 -68Q-34 -46 -33 0ZM-33 0Q-28 -41 -7 -94
          Q-15 -46 -19 0ZM-17 0Q-12 -48 -20 -95Q-6 -73 -5 0ZM-6 0Q-2 -58 14 -105
          Q9 -64 8 0ZM8 0Q11 -32 35 -60Q24 -36 22 0ZM22 0Q26 -49 50 -77Q37 -48 34 0Z" />
        <path fill="#c2d0b9" d="M-47 0Q-40 -29 -38 -55Q-31 -38 -35 0ZM-26 0Q-32 -36 -38 -49
          Q-24 -42 -20 0ZM-13 0Q-17 -38 -27 -66Q-13 -57 -8 0ZM4 0Q2 -49 -6 -71Q9 -53 11 0
          M15 0Q15 -35 22 -66L23 -39L19 0ZM31 0Q27 -50 18 -74Q33 -64 38 0Z" />
        <path fill="#abc0a4" d="M-40 0L-25 -77L-19 -110L-24 -103L-31 -78L-43 0ZM2 0Q-8 -69 -21 -114
          Q-15 -114 -7 -86Q3 -44 9 0ZM27 0Q28 -65 46 -96Q38 -57 37 0Z" />
      </g>
    </defs>
    <rect width="1000" height="500" fill={`url(#${sky})`} />
    <path d="M0 86Q24 92 44 105Q53 116 65 126Q104 122 126 150Q156 133 179 158Q210 145 235 158
      Q252 138 270 139Q296 143 310 162Q333 160 352 180Q374 177 390 192Q415 197 438 209L480 213
      Q508 206 524 191Q550 185 567 191Q591 170 613 169Q623 147 640 145Q642 124 657 118
      Q669 110 688 114Q703 80 728 83Q756 84 770 112Q795 109 819 115Q833 121 845 143
      Q867 139 887 155Q900 147 920 151Q937 144 956 160Q975 164 1000 182V500H0Z" fill={`url(#${cloud})`} />
    <path fill="#e2e4d9" opacity=".45" d="M0 101Q35 104 62 137L99 134L144 152L170 151L184 173L142 174
      L94 159L52 154L0 144ZM597 179Q620 149 639 148L664 134L691 133L705 116L736 101L754 108L763 125
      L788 132L810 129L829 146L814 153L792 150L756 161L731 146L709 146L687 157L657 157L650 173Z" />
    <g opacity=".77">
      {grassClumps.map(([x, y, size, lean]) => <use key={x} href={`#${grass}`}
        transform={`translate(${x} ${y}) rotate(${lean}) scale(${size} ${size * .94})`} />)}
    </g>
    <rect y="353" width="1000" height="144" fill={`url(#${green})`} />
    <g fill="none" stroke="#d0dcce" strokeWidth="3.7" opacity=".58">
      <path d="M43 464Q39 425 13 396M110 475Q119 422 142 391M149 452L136 414L124 398M214 462L219 433L210 394
        M281 471Q275 412 245 381M328 472L348 423L357 388M397 472L385 426L371 405M480 478Q476 423 454 395
        M559 474L573 432L573 408M638 469Q632 431 604 395M697 473L710 427L705 384M728 472L750 422L746 396
        M826 470Q827 422 804 390M895 479Q881 432 861 405M928 461L934 426L954 400M972 466L982 423" />
    </g>
  </>;
}

function Wildflowers() {
  const pink = useId();
  const yellow = useId();
  const petal = useId();
  return <>
    <defs>
      <linearGradient id={pink} x2="0" y2="1">
        <stop stopColor="#b46ca4" /><stop offset=".32" stopColor="#bb5a9c" />
        <stop offset=".71" stopColor="#97366e" /><stop offset="1" stopColor="#702c54" />
      </linearGradient>
      <linearGradient id={yellow} x2="0" y2="1">
        <stop stopColor="#e0c548" /><stop offset=".45" stopColor="#dfaf2d" />
        <stop offset="1" stopColor="#c38327" />
      </linearGradient>
      <path id={petal} d="M-3 9Q-8 -5 -15 -21Q-20 -42 -16 -63L-12 -72L-6 -68L-2 -77L3 -73L9 -79
        L13 -73L18 -72L21 -61Q23 -51 16 -33L10 -16L5 3Z" />
    </defs>
    <path d="M529 268Q520 303 522 341Q533 394 530 444M438 335Q437 369 458 395L477 437"
      fill="none" stroke="#344d32" strokeWidth="5.2" />
    <path fill="#657c4c" d="M526 365L541 351L548 335Q548 353 533 368ZM460 399Q443 397 429 377
      Q449 382 460 393ZM531 418Q536 399 549 388Q543 410 532 422Z" />
    <g transform="translate(535 254)" fill={`url(#${pink})`}>
      {pinkPetals.map(([angle, width, height]) => <use key={angle} href={`#${petal}`}
        transform={`rotate(${angle}) scale(${width} ${height})`} />)}
      <path d="M0 -14Q-4 -48 1 -86M5 -18Q18 -42 46 -65M12 -11L60 -45M14 0L72 -17
        M14 7Q53 11 69 32M11 12Q35 25 49 60M4 17Q13 50 26 79M-4 14Q-11 48 -11 77
        M-9 14L-32 58M-13 9L-52 39M-14 1L-57 7M-14 -8Q-40 -23 -44 -60"
        stroke="#e495bf" strokeWidth="3" opacity=".77" fill="none" />
      <ellipse cx="1" cy="-1" rx="22" ry="19" fill="#a47438" />
      <path fill="#d5b147" d="M-18 -5L-13 -13L-7 -12L-5 -17L1 -14L6 -18L12 -12L17 -11L20 -3L16 7
        L12 8L9 15L2 13L-3 17L-9 12L-16 11L-15 5L-20 2Z" />
      <path d="M-10 -2L-8 -7M-3 7L-1 -5M3 -4L6 -10M9 7L11 1"
        stroke="#edce64" strokeWidth="3" strokeLinecap="round" />
    </g>
    <g transform="translate(442 325)" fill={`url(#${yellow})`}>
      {goldPetals.map(([angle, width, height]) => <use key={angle} href={`#${petal}`}
        transform={`rotate(${angle}) scale(${width} ${height * .95})`} />)}
      <path d="M-9 -8L-36 -50L-46 -58M-1 -11L-5 -56M6 -9L25 -50L36 -60M10 -2L50 -27L64 -29
        M11 3L59 5M11 10Q42 20 51 36M6 14L37 56M1 14L7 64M-5 13L-20 61M-10 10L-38 48M-14 3L-60 23
        M-12 -3L-62 -4" fill="none" stroke="#efd55c" strokeWidth="3.4" opacity=".76" />
      <path fill="#b87327" opacity=".56" d="M-16 -10L-33 -33L-28 -44L-11 -18L-3 -30L2 -15L12 -27L11 -11
        L48 -26L46 -17L19 -5L45 5L28 10L55 16L45 23L19 14L26 40L14 26L6 15L6 39L-3 21L-15 40
        L-14 19L-37 35L-34 24L-15 12L-38 6L-25 -3L-48 -11Z" />
      <path fill="#3b3930" d="M-17 -3L-14 -10L-7 -11L-4 -15L1 -13L6 -16L11 -12L17 -8L16 -2L20 3L15 6
        L14 12L7 13L3 17L-3 13L-9 15L-13 11L-18 7Z" />
      <path fill="#5b5740" d="M-9 -4L-3 -8L0 -4L5 -7L8 -3L12 -2L8 4L4 3L2 7L-3 5L-7 5Z" opacity=".56" />
    </g>
  </>;
}

function Monarch() {
  const orange = useId();
  return <>
    <defs><linearGradient id={orange} x1=".2" x2=".98" y2="1">
      <stop stopColor="#bf643b" /><stop offset=".46" stopColor="#cf783e" />
      <stop offset="1" stopColor="#a75032" />
    </linearGradient></defs>
    {/* Raised wings in side view while the butterfly feeds. */}
    <path fill="#292a20" d="M429 111Q439 103 451 111Q477 125 495 152L513 180L526 204L525 222
      Q515 240 489 252Q472 263 454 267L437 277L427 271L422 263L413 263L414 255L405 247L406 238
      L402 229L407 220L406 210L413 202L416 194L426 189Q418 166 420 148L419 131L423 117Z" />
    <g fill={`url(#${orange})`} stroke="#513b26" strokeWidth="2" strokeLinejoin="round">
      <path d="M432 121Q443 119 452 129L445 138L434 134ZM433 136L445 141L447 151L433 146Z
        M433 149L449 153L452 164L433 159ZM434 162L453 168L452 179L434 174Z
        M435 177L452 182L454 193L435 187ZM450 139L458 133L470 144L463 151L451 151Z
        M454 154L465 151L478 155L468 165L457 169ZM456 172L468 169L479 160L485 168L473 177L456 181Z
        M457 183L474 178L487 173L494 182L477 188L459 190ZM456 195L477 191L494 184L503 194
        L484 199L461 203ZM463 207L484 202L503 197L510 204L489 208L468 212Z" />
      <path d="M420 204L431 198L449 194L452 204L436 208L418 211ZM418 214L435 211L452 207L455 217
        L435 221L417 223ZM418 228L439 224L455 220L460 229L444 234L419 239ZM421 242L445 237L458 232
        L466 239L445 247L427 251ZM430 255L449 250L469 242L479 246L457 257L439 265Z
        M460 215L472 212L492 210L511 209L511 214L490 219L466 223ZM467 226L489 222L510 217L508 222
        L490 229L473 233ZM474 235L491 230L507 223L502 231L488 239L481 244Z" />
    </g>
    <path fill="none" stroke="#b7a78a" strokeWidth="2.5" strokeLinecap="round"
      d="M430 119L431 119M442 116L443 117M452 121L453 123M466 130L468 132M479 143L480 145
      M490 157L491 158M502 174L503 176M512 191L514 193M418 223L420 222M414 233L416 233
      M416 244L417 245M422 254L424 254M430 263L431 265M444 268L447 266" />
    <path fill="#2b2722" d="M508 219L515 210L520 201L529 198L535 202L531 209L523 214L518 225L514 231Z" />
    <path d="M525 203Q526 174 538 152M528 203Q535 183 550 176M525 210L538 231L545 239"
      fill="none" stroke="#4e4938" strokeWidth="2" strokeLinecap="round" />
  </>;
}

export default function FloridaWildflowerPlate(props: PlateProps) {
  const print = useId();
  return <SeriesPlate {...props} jurisdiction="Florida" field="#c5d0c6"
    serial={{ stampedFace: FLORIDA_SPECIALTY_DIES, ink: "#1b2420", start: 44, end: 950, top: 134, bottom: 376,
      weight: 24, gap: [380, 606], reserveGap: true, square: true }}
    wells={[[834,54,118,42]]}>
    <defs><clipPath id={print}><rect x="10" y="14" width="980" height="473" rx="20" /></clipPath></defs>
    <g clipPath={`url(#${print})`}>
      <Meadow />
      <Wildflowers />
      <Monarch />
    </g>
    <g fill="#203941" fontFamily={PLATE_SANS} fontWeight="750" textAnchor="middle">
      <text x="489" y="96" textLength="355" lengthAdjust="spacing" fontSize="78">FLORIDA</text>
      <text x="492" y="473" textLength="438" lengthAdjust="spacing" fontSize="39" fill="#223128">STATE WILDFLOWER</text>
    </g>
    <TracedLettering text="Coreopsis" paths={coreopsisSignature}
      transform="translate(817 423)" fill="#384a33" />
  </SeriesPlate>;
}
