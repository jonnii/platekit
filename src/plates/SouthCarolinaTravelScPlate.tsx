"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

const FRONDS = [
  "M0 1Q-17 -42 -57 -61L-44 -60L-48 -66L-32 -61L-34 -67L-21 -60L-22 -64L-11 -52Q-6 -35 0 1Z",
  "M0 0Q-3 -47 23 -76L22 -66L30 -72L27 -59L36 -66L30 -50L36 -53L29 -41L33 -40Q16 -29 0 0Z",
  "M0 0Q26 -43 63 -45L56 -39L69 -38L55 -30L67 -30L51 -22L61 -20L44 -15L51 -13Q27 -15 0 0Z",
  "M0 0Q44 -19 69 -4L61 -3L69 3L57 4L66 11L51 9L53 16L39 13L41 20Q18 5 0 0Z",
  "M0 0Q34 4 55 35L44 30L49 40L36 35L39 47L28 39L26 48L20 36L15 42Q14 20 0 0Z",
  "M0 0Q19 30 4 55L2 45L-4 53L-6 41L-12 48L-13 34L-19 38Q-11 19 0 0Z",
  "M0 0Q-12 33 -47 36L-39 28L-52 31L-45 21L-58 22L-50 15L-62 14L-52 9Q-23 3 0 0Z",
  "M0 0Q-23 9 -68 -11L-59 -13L-71 -19L-58 -22L-65 -28L-47 -27L-51 -33L-40 -29L-41 -34Q-18 -26 0 0Z",
];

export default function SouthCarolinaTravelScPlate(props: PlateProps) {
  return (
    <SeriesPlate {...props} jurisdiction="South Carolina" field={["#324362", "#fff6df", "#ffbb76", "#f46937"]}
      serial={{ ink: "#201f25", start: 57, end: 950, top: 125, bottom: 356, weight: 27, gap: [435, 578], reserveGap: true }} wells={[[46,388,126,70],[830,388,126,70]]}>
      <rect x="10" y="10" width="980" height="480" rx="23" fill="none" stroke="#dbd6d0" strokeWidth="15" />
      <path d="M22 403L61 405L85 400L100 402L133 388L158 393L175 390L191 397L211 401L231 396L250 397L264 384L284 386L298 383L314 392L336 392L354 387L367 392L388 388L410 397L437 393L456 401L473 398L488 406L518 400L535 398L547 401L572 395L596 397L620 388L643 387L655 392L676 387L690 392L709 389L723 393L742 393L761 399L774 394L794 397L809 391L827 393L850 383L874 388L895 394L921 397L943 391L978 403V466H22Z" fill="#314574" />
      <path d="M500 407Q506 363 508 326L506 270L516 264L520 323Q519 363 517 410Z" fill="#253b69" />
      <g transform="translate(513 243)" fill="#253b69">{FRONDS.map((path, i) => <path key={i} d={path} />)}
        <path d="M0 8Q-31 -34 -16 -64Q8 -55 10 -21L34 -34L30 -7L41 9L21 18L8 29L-17 22L-36 4Z" />
        <path d="M-6 -23L-9 -31L-3 -29ZM25 1L31 -4L30 2ZM-19 -5L-27 -8L-20 -11ZM10 12L17 16L11 20Z" fill="#96a5b3" opacity=".6" />
      </g>
      <path d="M462 112C481 113 490 129 490 140C490 157 476 167 460 167C444 167 434 153 434 142C441 156 456 159 467 153C480 146 482 131 473 120Q468 114 462 112Z" fill="#254473" />
      <Legend y={90} width={538} size={79} ink="#28384c" font="serif">South Carolina</Legend>
      <Legend y={452} width={438} size={46} ink="#fff" font="serif">TRAVEL2SC.COM</Legend>
    </SeriesPlate>
  );
}
