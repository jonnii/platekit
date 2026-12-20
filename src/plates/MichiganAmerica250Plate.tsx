"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function MichiganAmerica250Plate(props: PlateProps) {
  const field = useId();
  return (
    <SeriesPlate {...props} jurisdiction="Michigan" field="#c3123e"
      serial={{ ink: "#fffaf7", start: 105, end: 947, top: 115, bottom: 333, weight: 34, split: [2, 3], gap: [322, 492] }} wells={[[833,401,122,72]]}>
      <defs><linearGradient id={field} x1="0" x2="1" y1="0" y2=".12">
        <stop stopColor="#bc0b36" /><stop offset=".48" stopColor="#dd1346" /><stop offset="1" stopColor="#be0934" />
      </linearGradient></defs>
      <rect width="1000" height="500" fill={`url(#${field})`} />
      <path fill="#152f76" d="M0 0H186V500H0Z" />
      {[54, 137, 210, 283].map(y => <path key={y} transform={`translate(55 ${y})`} fill="#fcfaf4" stroke="#fcfaf4" strokeWidth="4" strokeLinejoin="round"
        d="M0 -26L7 -8H27L12 4L17 23L0 12L-17 23L-12 4L-27 -8H-7Z" />)}
      <path d="M174 363C225 372 267 367 310 372S385 386 421 383S490 367 528 375S590 389 625 383S676 360 710 368S760 385 792 382S830 367 859 369L920 382M174 417C225 426 267 421 310 426S385 438 421 436S490 421 528 428S590 441 625 434S676 412 710 420S760 437 792 432S830 417 859 420L920 434"
        stroke="#faf6ed" fill="none" strokeWidth="24" strokeLinecap="round" />
      <path d="M39 362Q51 332 73 337Q97 343 92 366Q89 380 73 394L45 417H89M119 361Q90 392 89 409Q87 438 112 443Q137 449 145 428Q153 406 132 397Q112 389 99 407"
        fill="none" stroke="#fff9ed" strokeWidth="18" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M39 362Q51 332 73 337Q97 343 92 366Q89 380 73 394L45 417H89M119 361Q90 392 89 409Q87 438 112 443Q137 449 145 428Q153 406 132 397Q112 389 99 407"
        fill="none" stroke="#152f76" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <Legend x={510} y={86} width={441} size={66} weight={650} ink="#fff9ed">MICHIGAN</Legend>
    </SeriesPlate>
  );
}
