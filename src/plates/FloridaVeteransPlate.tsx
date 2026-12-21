"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { Star } from "../internal/BaselinePlate.js";
import { FLORIDA_DIES } from "../internal/floridaDies.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

const stars = [
  [5, 76], [70, 57], [117, 121], [192, 77], [245, 134], [316, 115], [369, 168],
  [19, 197], [94, 181], [168, 245], [232, 213], [313, 246], [400, 228], [474, 197], [547, 248],
  [8, 291], [59, 315], [164, 290], [224, 352], [307, 319], [389, 307], [517, 291], [744, 205],
];

export default function FloridaVeteransPlate(props: PlateProps) {
  const folds = useId();
  return <SeriesPlate {...props} jurisdiction="Florida" field="#dbe1df"
    serial={{ stampedFace: FLORIDA_DIES, square: true, ink: "#151616", start: 199, end: 790, top: 154, bottom: 369, weight: 25 }}
    wells={[[838,42,118,73]]}>
    <defs>
      <linearGradient id={folds} x1=".75" y1=".25" x2=".18" y2=".71">
        <stop stopColor="#dadecd" stopOpacity="0" /><stop offset=".49" stopColor="#e9e2ca" stopOpacity=".24" />
        <stop offset="1" stopColor="#8d9aa4" stopOpacity="0" />
      </linearGradient>
    </defs>
    <path fill="#c68a7e" d="M612 5Q756 59 940 3H1005V104Q895 132 762 222Z
      M478 495Q630 368 779 353Q924 338 1005 308V397Q851 401 691 495Z" />
    <path fill="#94acba" opacity=".7" d="M0 444Q304 365 582 372Q748 374 1003 223V301
      Q816 419 573 423Q340 419 81 490L0 487Z" />
    <path fill="#718da8" d="M-6 6H675Q713 73 773 106Q829 138 868 199Q780 263 659 292
      Q555 319 430 332Q317 352 215 410Q106 446 -6 469Z" />
    <path fill="#69849e" opacity=".46" d="M-8 237Q130 259 228 228Q366 182 474 205Q582 227 726 165
      Q787 147 825 157L861 195Q727 239 614 269Q499 295 387 285Q237 275 120 314Q34 329 -8 319Z" />
    <rect width="1000" height="500" fill={`url(#${folds})`} />
    <g fill="#dce1d6" opacity=".77">
      {stars.map(([x, y], i) => <g key={x} transform={`translate(${x} ${y}) rotate(${i % 5 * 5 - 14}) scale(1.23 .75)`}>
        <Star x={0} y={0} size={37 + i % 3 * 4} fill="#dce1d6" />
      </g>)}
    </g>
    <Legend y={109} width={395} size={86} ink="#151616">FLORIDA</Legend>
    <Legend x={499} y={462} width={287} size={57} ink="#151616">VETERAN</Legend>
  </SeriesPlate>;
}
