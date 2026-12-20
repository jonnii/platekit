"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function PrinceEdwardIslandPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Prince Edward Island" field="#fff" rim="#10753b"
    serial={{ ink: "#137f3e", start: 43, end: 957, top: 126, bottom: 350, weight: 31, gap: [418, 586], reserveGap: true }} wells={[[817,32,137,81]]}>
    <path d="M431 156H569V238Q565 301 500 322Q431 301 431 238Z" fill="#fcf7ef" stroke="#495357" strokeWidth="4" />
    <path d="M434 160H566V214H434Z" fill="#af1e19" /><path d="M449 185H550" stroke="#ffca4c" strokeWidth="18" strokeDasharray="18 5" />
    <path fill="#31834f" d="M444 284L485 270V247L455 251L496 215L541 250H510V274L547 284Z" />
    <path d="M51 399H75V448H51ZM129 399H153V448H129ZM101 448L98 428L79 418L94 416L102 395L111 416L124 418L106 428Z" fill="#df3936" />
    <Legend y={98} width={583} size={60} ink="#0c8343" font="condensed">PRINCE EDWARD ISLAND</Legend>
    <Legend y={441} width={305} size={63} ink="#0c8343" font="condensed">C A N A D A</Legend>
  </SeriesPlate>;
}
