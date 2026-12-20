"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function OklahomaScissortailPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Oklahoma" field={["#a9c2d3", "#5aa3c8", "#84c5dc"]}
    serial={{ ink: "#1d1b1e", start: 55, end: 955, top: 151, bottom: 355, weight: 29, gap: [443, 557], separator: <rect x={453} y={220} width={94} height="22" rx="4" fill="#272223" /> }} wells={[[45,31,110,77],[844,36,113,72]]}>
    <path d="M-10 215Q219 239 335 272L502 192L419 193L298 127L410 136L337 88L495 114L429 39L570 94L622 42Q667 16 715 58L787 78L727 94Q690 191 599 217Q715 349 971 446L817 433L854 484Q658 435 527 268Q444 329 332 311L68 510L3 493L260 311L0 343L145 302L0 295Z" fill="#efe8e1" opacity=".84" />
    <Legend y={58} width={266} size={40} ink="#17171d">EXPLORE</Legend>
    <Legend y={107} width={393} size={54} ink="#17171d">OKLAHOMA</Legend>
    <Legend y={422} width={414} size={39} ink="#93312e">TRAVELOK.COM</Legend>
  </SeriesPlate>;
}
