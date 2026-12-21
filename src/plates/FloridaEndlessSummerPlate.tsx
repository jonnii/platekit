"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { FLORIDA_DIES } from "../internal/floridaDies.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

const surfGlints = Array.from({ length: 74 }, (_, i) => {
  const y = 257 + i * 31 % 230;
  const x = (i * 107 % 1007) - 10;
  return `M${x} ${y}q${5 + i % 30} ${i % 4 - 2} ${18 + i % 61} ${i % 5 - 2}`;
}).join("");

export default function FloridaEndlessSummerPlate(props: PlateProps) {
  const sun = useId();
  const ocean = useId();
  return <SeriesPlate {...props} jurisdiction="Florida" field={["#e9bb61", "#d75d42", "#e36d45", "#efb643"]}
    serial={{ stampedFace: FLORIDA_DIES, square: true, ink: "#201e1d", start: 380, end: 953, top: 169, bottom: 389, weight: 25 }}
    wells={[[831,40,128,65]]}>
    <defs>
      <radialGradient id={sun} cx=".48" cy=".63" r=".62">
        <stop stopColor="#fff095" /><stop offset=".77" stopColor="#eed075" /><stop offset="1" stopColor="#eebb60" stopOpacity=".76" />
      </radialGradient>
      <linearGradient id={ocean} x2="0" y2="1">
        <stop stopColor="#e3a741" /><stop offset=".36" stopColor="#edc367" />
        <stop offset=".69" stopColor="#d58c40" /><stop offset="1" stopColor="#eeb45a" />
      </linearGradient>
    </defs>
    <circle cx="166" cy="212" r="146" fill={`url(#${sun})`} />
    <path fill={`url(#${ocean})`} d="M0 253H1000V500H0Z" />
    <path fill="#f0c96b" d="M36 251Q165 244 285 252L302 281L258 292L278 312L248 332L295 344L262 376L351 391
      L302 421L341 441L299 486H40L63 450L28 425L65 405L29 376L74 357L51 330L23 306L45 281Z" />
    <path fill="none" stroke="#df913d" strokeWidth="2.6" opacity=".68" d={surfGlints} />
    <path fill="none" stroke="#f4da8b" strokeWidth="3.4" opacity=".77" transform="translate(16 7)" d={surfGlints} />
    <path d="M-8 393Q83 407 166 400T323 403Q546 384 726 404T1008 404M-11 432Q51 420 129 436T295 433
      Q470 420 621 441Q760 452 851 430L1009 426" stroke="#fff1bd" opacity=".83" strokeWidth="6" fill="none" />
    <path fill="#2c2922" d="M143 129L148 124L159 128L167 137L165 143L170 147L161 153L159 160
      Q147 164 147 171L169 171L181 183Q225 161 277 150Q308 145 327 154Q342 162 322 182
      Q278 234 179 269L175 287L160 305L162 323L151 345L157 369L172 376L171 382L135 382L133 369
      L135 347L129 321L129 283Q65 309 47 296Q31 286 58 260L112 213L118 185L128 175L136 173
      L139 162L134 154L134 146L130 140Z" />
    <path d="M120 228Q188 190 279 160" stroke="#6a573c" strokeWidth="3" opacity=".6" fill="none" />
    <Legend y={107} width={390} size={87} ink="#28231d">FLORIDA</Legend>
    <Legend y={456} width={689} size={68} ink="#28231d">ENDLESS SUMMER</Legend>
  </SeriesPlate>;
}
