"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function ArizonaInGodWeTrustPlate(props: PlateProps) {
  const blue = useId();
  const sunrise = useId();
  const west = useId();
  return <SeriesPlate {...props} jurisdiction="Arizona" field="#e0e2e7"
    serial={{ ink: "#e8e9e7", start: 257, end: 954, top: 153, bottom: 372, weight: 20 }} wells={[[840,28,115,94]]} rim="#d9dce1">
    <defs>
      <linearGradient id={blue} x1=".12" x2=".91" y2="1">
        <stop stopColor="#3b3f76" /><stop offset=".59" stopColor="#354577" /><stop offset="1" stopColor="#33558d" />
      </linearGradient>
      <radialGradient id={west} cx=".16" cy=".94" r=".86">
        <stop stopColor="#5e9dbe" /><stop offset=".4" stopColor="#377fb7" stopOpacity=".64" />
        <stop offset="1" stopColor="#3379ae" stopOpacity="0" />
      </radialGradient>
      <radialGradient id={sunrise} cx=".5" cy=".93" r=".69">
        <stop stopColor="#ffc256" /><stop offset=".27" stopColor="#dfa739" /><stop offset=".65" stopColor="#ae9f74" stopOpacity=".76" />
        <stop offset="1" stopColor="#b4a776" stopOpacity="0" />
      </radialGradient>
    </defs>
    <rect x="22" y="14" width="955" height="474" rx="18" fill={`url(#${blue})`} />
    <path fill="#245e98" opacity=".71" d="M23 25L12 276L160 430Z M159 428L260 13H511Z
      M158 428L690 13H837Z M159 429L973 154V293Z M157 426L975 347V419Z" />
    <path fill="#24629c" opacity=".48" d="M153 433L648 399L967 357L973 417L679 450Z" />
    <rect x="22" y="152" width="499" height="280" fill={`url(#${west})`} />
    <ellipse cx="151" cy="406" rx="161" ry="63" fill={`url(#${sunrise})`} />
    <path fill="#272b2c" d="M22 426L68 427L91 422L120 425L149 423L174 419L198 421L226 427L254 421
      L276 423L308 411L327 413L358 405L373 407L398 398L423 401L441 393L469 388L488 393L504 382
      L526 386L542 380L566 388L588 393L600 382L622 382L640 375L664 383L687 370L705 371L728 384
      L741 376L762 382L779 378L801 393L819 391L840 399L862 396L885 409L901 407L918 416L942 414
      L959 421L977 418V486H22Z" />
    <Legend y={82} width={394} size={63} weight={500} ink="#efeee6" font="serif">ARIZONA</Legend>
    <Legend y={190} width={45} size={34} weight={500} ink="#efeee6" font="serif" x={145}>IN</Legend>
    <Legend y={248} width={150} size={69} weight={500} ink="#efeee6" font="serif" x={145}>GOD</Legend>
    <Legend y={281} width={64} size={36} weight={500} ink="#efeee6" font="serif" x={145}>WE</Legend>
    <Legend y={339} width={205} size={69} weight={500} ink="#efeee6" font="serif" x={145}>TRUST</Legend>
  </SeriesPlate>;
}
