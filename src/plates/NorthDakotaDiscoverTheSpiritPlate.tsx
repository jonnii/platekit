"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function NorthDakotaDiscoverTheSpiritPlate(props: PlateProps) {
  return (
    <SeriesPlate {...props} jurisdiction="North Dakota" field={["#50abc8", "#8bc6d9", "#c4d5d9", "#e5dfda"]}
      serial={{ ink: "#20191d", start: 79, end: 913, top: 141, bottom: 377, weight: 27 }} wells={[[837,23,130,85]]}>
      <rect x="9" y="9" width="982" height="482" rx="26" fill="none" stroke="#e9e3de" strokeWidth="19" />
      <path d="M21 390L46 391L61 384L85 388L139 382L185 389L218 385L265 392L281 381Q301 375 331 380L379 379L423 374L456 381L474 391L512 379L562 377L587 383L637 370L665 368L685 375L764 371L817 371L850 388L872 378L897 397L924 387L979 398V482H21Z" fill="#938679" />
      <path d="M21 420Q134 415 216 418Q324 410 417 415Q538 416 591 412Q718 423 829 418Q892 416 979 423V483H21Z" fill="#d69514" />
      <path d="M21 470Q195 463 345 474T630 474T979 468V483H21Z" fill="#cb8822" opacity=".58" />
      <path d="M249 398H746L752 446H247Z" fill="#221719" />
      <g fill="#672523">
        <path d="M39 473Q80 456 118 460L173 459Q208 457 245 473L198 468L181 473L142 469L124 473L89 467L68 472Z" />
        <path d="M77 424Q76 398 96 388Q112 373 131 371Q145 368 160 385L170 396L188 395Q202 405 198 423L190 432L183 426L179 442L166 450L160 462L155 464L155 449L144 453L139 469H132L133 451L119 448L109 469H103L105 452L97 447L91 457L87 467H81L83 450Q77 442 77 424Z" />
        <path d="M78 416Q68 412 69 428L62 431L67 418L77 413Z" />
        <path d="M180 401Q173 404 181 414Q185 412 185 408L188 411Q187 400 180 401Z" fill="#f7e0cd" />
      </g>
      <g transform="translate(735 463)" fill="none" stroke="#7e2e13" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M0 -11Q71 11 176 -51M-5 1Q69 17 172 -35M6 3Q104 -2 172 -60" />
        <path d="M87 -12L79 -25L92 -20L90 -34L103 -29L101 -41L115 -36L116 -47L127 -43L133 -55L140 -49L145 -62L151 -55L160 -68L165 -60L174 -65L170 -53L183 -56L176 -43L186 -45L179 -34L187 -32Q147 -5 112 -4Z" />
        <path d="M148 -41L148 -51M137 -35L128 -40M121 -28L115 -33M159 -33L173 -35M147 -28L162 -27M126 -18L140 -16" />
      </g>
      <Legend y={106} width={473} size={87} ink="#faf6ed" font="script">Discover the Spirit</Legend>
      <Legend y={440} width={480} size={48} weight={600} ink="#fff">NORTH DAKOTA</Legend>
      <Legend y={476} width={360} size={29} ink="#6d2823">PEACE GARDEN STATE</Legend>
    </SeriesPlate>
  );
}
