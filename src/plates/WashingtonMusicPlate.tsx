"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

const pairedNotes = [[53,428,1.06,23],[890,441,1.16,25],[635,96,1.08,-15]];
const singleNotes = [[236,156,.5,5],[549,148,.45,-12],[41,93,.4,34],[86,146,.5,-13]];

export default function WashingtonMusicPlate(props: PlateProps) {
  const sun = useId();
  const note = useId();
  const singleNote = useId();
  const beam = useId();
  const light = useId();
  return <SeriesPlate {...props} jurisdiction="Washington" field={`url(#${sun})`}
    serial={{ ink: "#161416", start: 69, end: 930, top: 177, bottom: 386, weight: 23, square: true }}
    wells={[[710,57,117,72],[827,57,117,72]]}>
    <defs>
      <linearGradient id={sun}>
        <stop stopColor="#f6a740" /><stop offset=".24" stopColor="#f7aa42" /><stop offset=".44" stopColor="#f8c13d" />
        <stop offset=".58" stopColor="#f8da30" /><stop offset=".71" stopColor="#faec35" />
        <stop offset=".84" stopColor="#f7d22e" /><stop offset="1" stopColor="#f6b43a" />
      </linearGradient>
      <linearGradient id={light} x2="0" y2="1">
        <stop offset=".33" stopColor="#fbd12e" stopOpacity="0" /><stop offset=".71" stopColor="#fbd12e" stopOpacity=".27" />
        <stop offset="1" stopColor="#fbd12e" stopOpacity=".58" />
      </linearGradient>
      <linearGradient id={beam}>
        <stop stopColor="#a88755" /><stop offset=".31" stopColor="#9a8a5c" />
        <stop offset=".71" stopColor="#96944e" /><stop offset="1" stopColor="#a8884e" />
      </linearGradient>
      <path id={note} d="M-18 2Q-21 -7 -10 -12Q3 -17 12 -11L24 -49Q27 -54 32 -53L65 -39L55 13
        Q53 25 40 30Q25 34 22 24Q18 14 31 8Q41 3 51 8L57 -28L29 -41L20 -7
        Q16 7 2 11Q-13 14 -18 2Z" />
      <path id={singleNote} d="M-22 -1Q-24 -12 -9 -13Q7 -17 17 -8L42 -49Q44 -54 47 -51
        Q45 -33 52 -24Q57 -4 43 9L35 12Q49 -6 44 -21L40 -30L24 -2Q18 11 4 10Q-18 11 -22 -1Z" />
    </defs>
    <rect width="1000" height="500" fill={`url(#${light})`} />
    <g fill="none" stroke={`url(#${beam})`} strokeWidth="3.4" opacity=".61">
      {[0, 1, 2, 3, 4].map(i =>
        <path key={i}
          d={`M${-4 - i * 7} -29Q${51 - i * 9} ${104 + i * 40} ${122 + i * 9} ${211 + i * 31}
            Q${179 + i * 14} ${257 + i * 23} 330 ${155 + i * 36}Q406 ${101 + i * 32} 468 ${117 + i * 34}
            Q555 ${174 + i * 32} 627 ${148 + i * 32}Q719 ${103 + i * 34} 764 ${105 + i * 36}
            Q830 ${99 + i * 34} ${1009 - i * 24} ${293 + i * 55}`} />)}
    </g>
    <g fill="#4e4c76" stroke="#786350" strokeWidth="2.2" opacity=".88">
      {pairedNotes.map(([x, y, scale, turn]) =>
        <use key={x} href={`#${note}`} transform={`translate(${x} ${y}) rotate(${turn}) scale(${scale})`} />)}
      {singleNotes.map(([x, y, scale, turn]) =>
        <use key={x} href={`#${singleNote}`} transform={`translate(${x} ${y}) rotate(${turn}) scale(${scale})`} />)}
    </g>
    <path transform="translate(4 5)" fill="#61506b" stroke="#9d7547" strokeWidth="2.6"
      d="M926 142Q922 136 929 133Q940 130 948 136Q955 143 948 149Q936 153 926 142Z" />
    <path transform="translate(4 5)" d="M948 142Q960 130 978 108Q976 122 981 133Q985 145 971 150"
      fill="none" stroke="#a4774e" strokeWidth="3.8" strokeLinecap="round" opacity=".72" />
    <Legend y={112} width={517} size={73} ink="#211e16" x={346}>WASHINGTON</Legend>
    <Legend y={461} width={470} size={51} ink="#614022" weight={800}>MUSIC MATTERS</Legend>
  </SeriesPlate>;
}
