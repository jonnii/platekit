"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { PLATE_SANS } from "../internal/BaselinePlate.js";

function Sunburst() {
  const rays = Array.from({ length: 23 }, (_, i) => {
    const angle = (i / 23) * Math.PI * 2;
    const between = angle + Math.PI / 23;
    const radius = 98 + (i % 3) * 6;
    return [
      196 + radius * Math.cos(angle), 258 + radius * Math.sin(angle),
      196 + 81 * Math.cos(between), 258 + 81 * Math.sin(between),
    ].map(n => n.toFixed(2)).join(" ");
  }).join(" ");
  return <>
    <polygon points={rays} fill="#ba552b" stroke="#8eb5b8" strokeWidth="2.8" />
    <circle cx="196" cy="258" r="70" fill="#d5e4dd" />
    <path d="M37 276Q77 296 116 282Q126 269 154 255Q164 252 147 250Q136 243 150 239Q172 232 197 234Q225 207 265 201Q283 201 303 195Q318 192 317 201Q317 208 303 214Q274 232 253 260Q244 280 232 292Q221 301 229 269Q202 287 171 301Q124 325 80 314Q49 308 36 290Q31 282 37 276Z" fill="#097b8c" stroke="#8eb9bf" strokeWidth="3" strokeLinejoin="round" />
    <path d="M110 309Q148 311 182 284Q159 293 141 298Q124 301 110 309Z M213 267Q250 221 305 204Q290 217 268 232Q231 256 213 267Z" fill="#d3e4dc" />
    <path d="M36 285Q64 311 99 303L119 293Q95 300 82 294Q54 291 36 285Z M181 293Q224 267 253 238Q284 211 312 199Q315 205 297 213Q273 232 260 254L234 288 232 276 243 252Q214 279 181 293Z" fill="#235c77" />
  </>;
}

export default function FloridaMiamiDolphinsPlate(props: PlateProps) {
  const id = useId();
  return <SeriesPlate {...props} jurisdiction="Florida" field={`url(#${id}-teal)`}
    serial={{ ink: "#eff7f4", start: 381, end: 952, top: 158, bottom: 380, weight: 28, square: true }} wells={[[837,37,118,66]]}>
    <defs><linearGradient id={`${id}-teal`} x2=".8" y2="1">
      <stop stopColor="#0c7481" /><stop offset=".56" stopColor="#086c7d" /><stop offset="1" stopColor="#106b79" />
    </linearGradient></defs>
    <Sunburst />
    <Legend y={120} width={384} size={84} ink="#cee2df">FLORIDA</Legend>
    <g fontFamily={PLATE_SANS} fontWeight="750" fontSize="42" fontStyle="italic">
      <text x="300" y="452" textLength="181" lengthAdjust="spacingAndGlyphs" fill="#bc572e">M I A M I</text>
      <text x="492" y="451" textLength="206" lengthAdjust="spacingAndGlyphs" fill="#dde8e1">Dolphins</text>
    </g>
    <rect x="12" y="12" width="976" height="476" rx="27" fill="none" stroke="#bdcbca" strokeWidth="18" />
  </SeriesPlate>;
}
