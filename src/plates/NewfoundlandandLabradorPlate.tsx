"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function NewfoundlandandLabradorPlate(props: PlateProps) {
  const sheet = useId();
  return <SeriesPlate {...props} jurisdiction="Newfoundland and Labrador" field="#e8ecf1"
    serial={{ ink: "#134b9c", start: 50, end: 950, top: 116, bottom: 337, weight: 30, gap: [427, 557], reserveGap: true }}>
    <defs>
      <linearGradient id={sheet} x1="0" y1=".9" x2=".7" y2=".5">
        <stop offset="0.00" stopColor="#e8ecf1" />
        <stop offset="0.50" stopColor="#cad3e0" />
        <stop offset="1.00" stopColor="#bfc8d8" />
      </linearGradient>
    </defs>
    <rect width="1000" height="500" fill={`url(#${sheet})`} />
    <g transform="translate(528 350) scale(.89)">
      <path d="M-31 -1Q-12 -6 2 20L-1 -14H4L5 12Q8 -20 25 -21Q20 -4 8 19Q18 6 37 5Q33 22 1 25Z" fill="#438478" />
      <path d="M-10 -39Q-23 -48 -16 -55Q-5 -60 2 -48Q14 -54 18 -44L13 -27L5 -32L0 -20L-9 -28L-20 -26L-18 -36Z" fill="#d86c4b" />
      <path fill="#a34337" d="M-10 -40L-2 -45L12 -37L3 -27L-15 -35Z" />
      <circle cy="-39" r="4" fill="#eebd64" />
    </g>
    <Legend y={409} width={325} size={55} ink="#223d53" font="serif">Newfoundland</Legend>
    <Legend y={456} width={201} size={55} ink="#223d53" font="serif">Labrador</Legend>
  </SeriesPlate>;
}
