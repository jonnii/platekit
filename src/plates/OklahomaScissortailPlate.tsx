"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function OklahomaScissortailPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Oklahoma" field={["#b7ccd8", "#77aeca", "#509ac2", "#69adcc"]}
    serial={{ ink: "#1d1b1e", start: 62, end: 936, top: 157, bottom: 369, weight: 27, gap: [412, 585], separator: <path d="M458 216H544L547 259L535 255L526 257L497 251L488 245V223H458Z" fill="#28252a" /> }} wells={[[45,31,110,77],[844,36,113,72]]}>
    <path fill="#93bcd0" d="M0 78Q80 106 117 88T200 90L262 62L292 66L322 49L368 59L416 29L704 82L751 42L812 82L1000 116V209L730 204L516 132L368 132L287 119L258 148L193 139L172 169L103 159L91 143L0 151Z" />
    <path fill="#d9d7d9" d="M422 0H684L671 90Q767 55 800 106L865 130L805 142Q733 205 587 243Q733 309 814 347Q906 404 1000 430Q925 431 895 414L998 450Q918 445 848 414L906 458Q817 441 757 412L764 433Q566 405 510 334Q470 294 476 233L428 279L217 476H164L293 361L129 478H89L256 360L249 346L262 334L252 324L271 315L258 303L268 298Q170 285 43 267Q57 244 249 241L0 220V205L218 221L0 192V174L424 193L407 103Z" />
    <path fill="#d3d2d4" d="M395 478Q545 424 780 471L744 484Z" opacity=".4" />
    <rect x="13" y="7" width="977" height="472" rx="32" fill="none" stroke="#d6d6dc" strokeWidth="15" />
    <Legend y={70} width={276} size={39} ink="#17171d">EXPLORE</Legend>
    <Legend y={122} width={456} size={56} ink="#17171d">OKLAHOMA</Legend>
    <Legend y={425} width={474} size={35} ink="#93312e">TRAVELOK.COM</Legend>
  </SeriesPlate>;
}
