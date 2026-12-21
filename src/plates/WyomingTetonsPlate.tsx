"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Rider } from "../internal/PreviousIllustrations.js";

export default function WyomingTetonsPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Wyoming" field={["#b2c5d9", "#abcae2", "#d4dbdb", "#6b99c4", "#5288b5"]}
    serial={{ ink: "#151827", start: 30, end: 984, top: 131, bottom: 354, weight: 36, gap: [242, 422], reserveGap: true, split: [2, 4] }} wells={[[63,38,109,69]]}>
    <path fill="#f4f1e1" opacity=".5" d="M0 79Q53 46 92 84L136 69L195 87Q182 51 248 61Q288 83 320 97Q356 86 374 103L444 104L422 130L273 109L172 125L132 107L0 115ZM442 78L495 45L557 82Q517 15 603 44L651 60L679 87L748 104L631 99L586 74L545 106Z" />
    <path fill="#6a97c4" d="M18 290L170 211L264 244L335 222L418 195L488 219L543 173L587 197L646 185L748 112L799 157L820 172L883 155L945 214L1000 229V411H0Z" />
    <path fill="#94b6d4" d="M149 270L253 221L330 245L401 206L476 223L510 195L550 174L509 237L628 201L749 112L700 187L776 145L797 169L852 180L901 160L963 215L857 191L771 206L692 198L556 258L340 269Z" />
    <path fill="#234e53" d="M0 381L184 375L401 379L630 371L1000 378V474L857 459L729 432L811 473L521 490L0 492Z" />
    <path fill="#3a666a" d="M523 395L857 386L975 385V424L859 401L776 421Z" />
    <path fill="#182d36" d="M0 409L156 391L272 405L516 385L689 429L883 456L912 490H0Z" />
    <g fill="#213c42">{Array.from({length:64}, (_,i) => <path key={i} transform={`translate(${21+i*14} ${386+i%8*11}) scale(1 ${.5+i%7*.12})`} d="M-9 0L-3 -11L-7 -9L0 -26L7 -9L4 -11L10 0Z" />)}</g>
    <rect x="13" y="13" width="974" height="473" rx="34" stroke="#d4d1d2" strokeWidth="18" fill="none" />
    <Legend y={454} width={441} size={103} ink="#f9f7ee" font="serif" outline="#0d172d">WYOMING</Legend>
    <g transform="translate(-27 -18) scale(.9 1.03)">
      <Rider />
    </g>
  </SeriesPlate>;
}
