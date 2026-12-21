"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate from "../internal/SeriesPlate.js";
import { TracedLettering } from "../internal/Lettering.js";
import { CA_NAME } from "../internal/traces/ca.js";

const HAND = `M97 364L80 321Q67 289 81 283Q90 281 99 303L120 328L113 287L113 232
  Q113 215 121 216Q131 216 132 237L138 289L144 281L145 224Q146 205 155 205Q165 206 167 225L169 281
  L174 303L179 246Q182 217 191 219Q200 221 196 250L194 288L192 316L200 322L218 293Q228 274 234 279
  Q240 284 230 306L215 340Q209 369 194 379Q182 388 146 383L120 381Z`;

function Poppies() {
  return (
    <g aria-label="California poppies">
      <path d="M0 477Q99 474 155 477T293 475T470 476T611 474T783 474T1000 473V490H0Z" fill="#7fa239" />
      {Array.from({ length: 67 }, (_, i) => {
        const x = 19 + i * 14.5 + (i * 71 % 17);
        const y = 471 - (i * 63 % 41) - (i % 8 < 3 ? 16 : 0);
        const lean = (i * 37 % 27) - 13;
        const blossom = i % 7 === 0 || i % 9 === 0 || i % 13 === 0;
        const green = ["#83a044", "#a7b551", "#648e36", "#759f43"][i % 4]!;
        return (
          <g key={i} transform={`translate(${x} 0)`}>
            <path d={`M0 478Q${lean * .24} 454 ${lean} ${y}M0 472Q-4 457 -14 447M1 467Q5 457 13 453`}
              fill="none" stroke={green} strokeWidth={i % 4 + 1.1} strokeLinecap="round" />
            <path d="M-3 463Q-16 465 -21 455Q-12 453 -3 463ZM2 469Q6 457 20 460Q16 467 2 469ZM-1 475Q-12 481 -21 473Q-13 470 -1 475Z" fill={green} />
            {blossom ? <g transform={`translate(${lean} ${y}) rotate(${lean + 4})`}>
              <path d="M-16 -6Q-14 -13 -7 -12Q0 -18 7 -12Q15 -15 17 -9Q14 -2 7 1Q3 6 -4 3Q-13 1 -16 -6Z"
                fill={i % 3 ? "#ef631b" : "#d64d19"} />
              <path d="M-13 -8Q-7 -10 -3 -6Q1 -13 5 -11Q10 -12 14 -9L7 -5L1 0Z" fill="#ffad2b" />
            </g> : <path d={`M${lean - 3} ${y + 1}Q${lean - 5} ${y - 7} ${lean + 1} ${y - 9}Q${lean + 7} ${y - 2} ${lean - 3} ${y + 1}Z`} fill={green} />}
          </g>
        );
      })}
    </g>
  );
}

export default function CaliforniaKidsPlate(props: PlateProps) {
  return (
    <SeriesPlate {...props} jurisdiction="California" field="#fefdfb"
      serial={{ ink: "#1d2a5f", start: 249, end: 942, top: 187, bottom: 412, weight: 29, square: true }}
      wells={[[32,29,136,75],[821,29,136,75]]}>
      <rect x="18" y="18" width="964" height="465" rx="27" fill="none" stroke="#a4a7a2" strokeWidth="2.5" />
      <Poppies />
      <path d={HAND} fill="#203365" />
      <TracedLettering transform="translate(0 -25) scale(.97 1)" text="California" fill="#bd2d1a" paths={[{ d: CA_NAME() }]} />
    </SeriesPlate>
  );
}
