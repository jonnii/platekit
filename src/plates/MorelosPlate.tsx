"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import MexicoPassenger, { Seal } from "../internal/MexicoPassenger.js";
import { Legend } from "../internal/SeriesPlate.js";

function Carving({ x, flip }: { x: number; flip?: boolean }) {
  return (
    <g transform={`translate(${x} 413) scale(${flip ? -1 : 1} 1)`} fill="none" stroke="#c1a95d" strokeWidth="3.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M-26 14V-4H-12V-12H4V-22H20Q34 -22 34 -9Q34 3 23 3Q14 2 16 -6Q21 -11 26 -5M-25 13H6Q17 13 17 5Q18 -3 8 -2Q2 -1 3 6M-14 15L-7 26H16Q29 26 29 17Q27 12 21 13M-30 -2Q-42 -6 -40 2Q-36 7 -31 5M-26 24L-21 32H17Q27 32 38 26" />
      <path d="M-56 8L-45 11L-35 24M-60 12L-48 16L-41 25M-63 16L-52 20L-48 25" />
    </g>
  );
}

export default function MorelosPlate(props: PlateProps) {
  const id = useId();
  const stock = `${id}-stock`, border = `${id}-border`, weave = `${id}-weave`;
  return (
    <MexicoPassenger {...props} jurisdiction="Morelos" marker="T" ink="#244731" markerInk="#c7ae59" markerY={97} top={127} bottom={344} serialWeight={18} field="#181e13">
      <defs>
        <linearGradient id={stock} x2="1" y2=".59">
          <stop stopColor="#edf0dd" /><stop offset=".51" stopColor="#e9ecd5" /><stop offset="1" stopColor="#d3d8c1" />
        </linearGradient>
        <linearGradient id={border} x2="1" y2=".78">
          <stop stopColor="#202a1a" /><stop offset=".33" stopColor="#142319" /><stop offset=".62" stopColor="#303a2f" /><stop offset="1" stopColor="#101b15" />
        </linearGradient>
        <pattern id={weave} width="99" height="38" patternUnits="userSpaceOnUse">
          <path d="M0 21L15 3L38 17V32H22V22H29M41 36L65 12L90 30L100 20M8 34L20 25M48 11L57 5H79L90 14H81L73 10H66L57 16" fill="none" stroke="#b3a46b" strokeWidth="1.4" opacity=".2" />
        </pattern>
      </defs>
      <rect width="1000" height="500" fill={`url(#${border})`} />
      <rect width="1000" height="500" fill={`url(#${weave})`} />
      <rect x="18" y="112" width="966" height="258" rx="16" fill={`url(#${stock})`} stroke="#798275" strokeWidth="4.5" />
      <path d="M28 124H971M27 125V358M974 126V359" stroke="#f3eee0" strokeWidth="3" fill="none" opacity=".6" />
      <path d="M0 417H247L262 431H305M695 431H738L753 417H1000" stroke="#99894d" strokeWidth="4" fill="none" />
      <Carving x={342} /><Carving x={660} flip />
      <Legend y={423} width={171} size={30} ink="#d3bc6a">LA TIERRA</Legend>
      <Legend y={450} width={225} size={29} ink="#d3bc6a">QUE NOS UNE</Legend>
      <Legend x={536} y={67} width={177} size={40} weight={850} ink="#dfd8ae">MORELOS</Legend>
      <Legend x={533} y={85} width={179} size={13} ink="#cbb467">LA TIERRA QUE NOS UNE</Legend>
      <g transform="translate(401 62)" fill="none" stroke="#b3a46d" strokeWidth="3.3">
        <path d="M-33 -20L-23 -35L-12 -27L0 -34L12 -26L23 -35L33 -21L30 17Q15 40 0 41Q-15 40 -30 17Z" />
        <path d="M-23 -16H23L21 18Q12 31 0 34Q-12 31 -21 18ZM-19 12L-12 1L-4 10L3 -9L10 4L17 -3M-18 21H18M0 7V27M-8 0L0 -11L9 0" />
      </g>
      <Seal x={71} y={419} ink="#b6bb9e" />
      <g transform="translate(934 427)" stroke="#aeae87" strokeWidth="2.8" fill="none" opacity=".7">
        <path d="M-27 -36H27V34H-27Z" /><path d="M-18 -23H18V15Q8 25 0 29Q-8 25 -18 15Z M-13 11L-4 1L4 10L13 -2M-9 -13L0 0L9 -13" />
      </g>
    </MexicoPassenger>
  );
}
