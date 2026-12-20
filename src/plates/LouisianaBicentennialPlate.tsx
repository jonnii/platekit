"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function LouisianaBicentennialPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Louisiana" field="#f6f4ee"
    serial={{ ink: "#452a27", start: 216, end: 930, top: 146, bottom: 355, weight: 24 }} wells={[[822,375,140,88]]}>
    <path fill="#a4cfc6" d="M0 241L74 247L92 187L103 302L205 172L231 332L276 263L316 412L339 282L361 385L420 310L442 402L584 363L650 401L736 274L791 376L834 297L918 378L1000 323V500H0Z" />
    <path fill="#28664b" d="M43 157H137V239L184 253L213 229L196 318L142 277L66 298L77 237Z" />
    <Legend y={104} width={381} size={92} ink="#7d2721" font="script">Louisiana</Legend>
    <rect x="391" y="370" width="210" height="102" fill="#fff" rx="0" />
    <rect x="319" y="403" width="67" height="31" fill="#b32227" rx="0" />
    <rect x="606" y="403" width="69" height="31" fill="#b32227" rx="0" />
    <Legend y={439} width={150} size={80} ink="#191821">200</Legend>
    <Legend y={468} width={140} size={28} ink="#191821" font="sans">YEARS</Legend>
  </SeriesPlate>;
}
