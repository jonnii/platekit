"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import MexicoPassenger from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

const foliage: [number, number, number, number][] = [
  [24, 109, -33, .53], [52, 151, 31, .82], [96, 135, -19, .69], [134, 72, 20, .86],
  [175, 38, -28, .93], [173, 98, 22, 1], [145, 171, -9, 1.2], [111, 202, -31, .7],
  [62, 234, 38, .74], [179, 226, 20, .83], [179, 350, -21, .8],
];
const blossoms: [number, number, number, number, string][] = [
  [32, 47, 12, .54, "#dbb97b"], [48, 54, -18, .74, "#e8bd62"], [33, 94, 29, .78, "#cb73af"],
  [67, 79, 29, .72, "#e393a2"], [113, 64, -15, 1.03, "#e3a46b"], [86, 34, -24, .68, "#ce8fb6"],
  [74, 166, 5, .94, "#bd7eb9"], [37, 179, 35, .64, "#e0b870"], [37, 206, -29, .74, "#d4778a"],
  [101, 221, -14, .57, "#dcad75"], [153, 205, 17, .56, "#cc8eb7"], [96, 102, 43, .55, "#d7a466"],
  [153, 131, 18, .35, "#d7b378"], [171, 269, -18, .52, "#ca91ae"],
];

function FloralMosaic() {
  const petals = useId();
  const sprig = useId();
  const tile = useId();
  const fade = useId();
  const mask = useId();
  return <g>
    <defs>
      <linearGradient id={fade} gradientUnits="userSpaceOnUse" x1="84" x2="204">
        <stop stopColor="#fff" />
        <stop offset=".56" stopColor="#fff" stopOpacity=".83" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
      <mask id={mask} x="15" y="18" width="198" height="467" maskUnits="userSpaceOnUse">
        <rect x="18" y="19" width="195" height="467" rx="23" fill={`url(#${fade})`} />
      </mask>
      <g id={sprig}>
        <path d="M0 29Q-19 20 -26 6Q-13 4 -5 15Q-16 -9 -12 -25Q-1 -20 1 1
          Q9 -17 18 -25Q21 -12 12 4Q22 -2 30 -3Q26 15 7 25L3 32Z" fill="#75a27a" />
        <path d="M1 26Q1 11 1 -1M1 22L-12 13M4 20L19 6" stroke="#a5bd8a" strokeWidth="2" fill="none" />
      </g>
      <g id={petals}>
        <path fill="currentColor" d="M-19 -3Q-22 -13 -13 -17Q-11 -24 0 -22Q9 -24 13 -15
          Q24 -12 22 0Q24 10 15 13Q11 23 0 20Q-11 22 -16 13Q-26 9 -19 -3Z" />
        <path fill="#fff1c9" opacity=".27" d="M-13 0Q-13 -11 -4 -13L2 -17L6 -10L14 -9L13 3L15 7
          L5 10L1 15L-6 10L-13 7Z" />
        <circle r="4" fill="#ead2a0" opacity=".56" />
      </g>
      <g id={tile}>
        {foliage.map(([x, y, angle, size]) =>
          <use key={y} href={`#${sprig}`} transform={`translate(${x} ${y}) rotate(${angle}) scale(${size})`} />)}
        {blossoms.map(([x, y, angle, size, color]) =>
          <use key={y} href={`#${petals}`} color={color} transform={`translate(${x} ${y}) rotate(${angle}) scale(${size})`} />)}
        <path fill="#ce7aa9" d="M20 87Q30 81 45 91L52 102Q41 117 29 108L20 103Z
          M67 35Q72 31 82 41L86 57L78 66L66 51Z" />
        <path fill="#7684b9" d="M65 122L51 113L62 112L74 104L79 86L86 99L85 112L96 120L88 125L91 132
          L78 128L70 131Z" />
        <path fill="#d78a90" d="M80 195Q79 190 91 191Q101 196 111 193Q128 194 141 206L148 217
          L144 233L139 227L134 215L122 210L111 210L109 222L104 222L101 210L91 209L86 217
          L81 212L85 203L78 200Z" />
        <path fill="#789b72" d="M25 155Q39 133 55 128Q57 149 40 155ZM99 153Q110 134 129 132
          Q120 154 104 155ZM52 216Q56 199 71 204Q72 220 56 226ZM105 91Q112 76 124 74
          Q123 86 118 93Z" />
        <path fill="#d2a765" d="M45 37Q43 23 54 24Q66 24 65 32L57 45L50 45ZM55 131L61 123
          L71 124L73 130L63 144L57 143ZM30 120Q35 115 41 121L39 130L31 135L26 128Z
          M37 171Q44 165 52 170L50 177L39 181L34 176ZM139 75L149 70L155 76L151 87
          L142 93L139 87ZM124 246L129 236L143 237L145 246L136 251Z" />
      </g>
    </defs>
    <g mask={`url(#${mask})`}>
      <use href={`#${tile}`} />
      <use href={`#${tile}`} transform="translate(-2 196)" />
      <use href={`#${tile}`} transform="translate(-4 392)" />
    </g>
  </g>;
}

function CityMarks() {
  return <>
    <g transform="translate(316 46)">
      <path fill="#a64b55" d="M0 0H45V29Q45 43 23 53Q2 43 0 30Z" />
      <path fill="#7d3341" d="M4 5H41V12H4ZM11 16H16V29H30V16H34V34L23 46L11 34ZM19 20H27V27H19Z" />
      <path stroke="#cd7c77" strokeWidth="2.6" fill="none" d="M6 15L40 37M39 15L6 37M11 4V11M34 4V11" />
    </g>
    <g transform="translate(374 37)">
      <path fill="#7b8758" d="M24 0L32 15L30 22L37 32L46 44L44 65L29 70L10 63L0 44L2 26L14 17Z" />
      <path fill="#c78663" d="M20 18L30 22L26 34L37 38L31 53L43 63L22 68L16 57L6 59L4 43L13 37L12 28Z" />
      <path fill="#b34862" d="M14 48L22 40L33 45L38 55L30 67L20 65L13 59Z" />
      <path stroke="#c6a867" strokeWidth="2.5" fill="none" d="M22 15L20 37L12 45M27 44L25 62L34 64" />
    </g>
    <Legend x={529} y={73} width={166} size={24} ink="#a05758">CIUDAD DE MÉXICO</Legend>
    <path d="M447 82H609" stroke="#ae9a69" strokeWidth="3.5" strokeDasharray="8 3 4 2" />
    {/* The printed marks in the lower corners remain distinct from hardware. */}
    <g transform="translate(91 445)" fill="none">
      <circle r="38" fill="#666d60" opacity=".82" />
      <circle r="35" stroke="#b4ac93" strokeWidth="3.5" />
      <circle r="28" stroke="#a59d86" strokeWidth="3" strokeDasharray="3.5 3" />
      <path d="M-24 -11L-11 -19L8 -17L16 -11L8 -7L18 0L23 12L9 14L4 21L-12 14L-19 3L-7 5
        L-11 -2L-21 -2Z" fill="#8e8f76" />
      <path d="M-18 -10L-4 -9L6 -2L14 7M-13 11L-3 8L1 16" stroke="#baa994" strokeWidth="2.5" />
    </g>
    <g transform="translate(891 384)">
      <path fill="#968468" d="M41 0L42 4L38 11L44 14L49 21L48 28L53 34L59 38L62 48
        L57 55L60 66L59 79L52 88L43 84L35 88L25 81L15 81L9 72L8 62L3 54L0 47L6 39L17 32L22 24L22 12L31 9Z" />
      <path fill="#7a715f" d="M30 11L37 9L41 17L39 23L44 32L44 42L57 47L52 55L33 50L24 55L13 52L5 46
        L21 35L25 27L22 20Z" />
      <path fill="#b8a885" d="M14 60L29 56L35 62L50 56L54 64L49 74L36 76L26 72L16 76Z" />
      <path d="M23 65L31 69L47 66M27 33L35 38L34 44" fill="none" stroke="#d0b892" strokeWidth="2.6" />
    </g>
  </>;
}

export default function MexicoCityPlate(props: PlateProps) {
  const sheet = useId();
  const shading = useId();
  const burgundy = "#9c5455";
  return <MexicoPassenger {...props} jurisdiction="Mexico City" field="#e2ecf0" ink="#191617"
    top={142} bottom={358} city>
    <defs>
      <linearGradient id={sheet} x2=".12" y2="1">
        <stop stopColor="#f4faff" />
        <stop offset=".058" stopColor="#e7eff7" />
        <stop offset=".25" stopColor="#dce7f0" />
        <stop offset=".85" stopColor="#e1ecf1" />
        <stop offset=".976" stopColor="#d4dfdf" />
        <stop offset="1" stopColor="#a8b2ad" />
      </linearGradient>
      <radialGradient id={shading} cx=".76" cy=".67" r=".66">
        <stop stopColor="#a5b8b7" stopOpacity=".27" />
        <stop offset="1" stopColor="#e5edf5" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect width="1000" height="500" fill={`url(#${sheet})`} />
    <rect width="1000" height="500" fill={`url(#${shading})`} />
    <FloralMosaic />
    <CityMarks />
    <Legend y={450} width={500} size={47} ink={burgundy}>09 CIUDAD DE MÉXICO</Legend>
    <Legend x={506} y={475} width={500} size={28} ink={burgundy}>TRANSPORTE PRIVADO AUTOMÓVIL</Legend>
  </MexicoPassenger>;
}
