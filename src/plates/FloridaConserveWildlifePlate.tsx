"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

const grassX = [15,46,72,105,144,171,199,229,258,289,314,345,376,403,429,462,489,524,560,602,645,678,711,750,787,822,862,894,927,957,983];
const mossX = [92,113,124,153,174,188,202,220,243,263,284,327,358,393];

export default function FloridaConserveWildlifePlate(props: PlateProps) {
  const id = useId();
  return <SeriesPlate {...props} jurisdiction="Florida" field={`url(#${id}-marsh)`}
    serial={{ ink: "#fffcf0", start: 382, end: 953, top: 151, bottom: 381, weight: 27, square: true }} wells={[[837,37,118,66]]}>
    <defs>
      <linearGradient id={`${id}-marsh`} x2="0" y2="1"><stop stopColor="#137f80" /><stop offset=".63" stopColor="#70ae99" />
        <stop offset=".644" stopColor="#b9aa6d" /><stop offset=".72" stopColor="#a9ae82" /><stop offset=".87" stopColor="#6fa89a" />
        <stop offset="1" stopColor="#254135" /></linearGradient>
      <linearGradient id={`${id}-bear`} x2=".34" y2="1"><stop stopColor="#303b36" /><stop offset=".42" stopColor="#181e1b" /><stop offset="1" stopColor="#101813" /></linearGradient>
      <linearGradient id={`${id}-rim`} x2="0" y2="1"><stop stopColor="#b9c4b6" /><stop offset="1" stopColor="#bbc7c3" /></linearGradient>
    </defs>
    <path fill="#30424a" d="M592 320L605 310 626 311 648 297 671 297 698 282 726 290 750 270 769 274 785 286 812 272 841 284 858 274 883 285 906 274 937 285 954 267 988 280V322Z" />
    <path fill="#40523e" d="M8 9H505Q462 41 389 51Q279 60 201 76Q147 92 101 101L85 164 82 338 55 378 55 274 51 116 38 184 38 390 31 443 7 429Z M896 9H997V447L966 417 961 255Q923 225 888 223L914 211 963 225V153L953 99Q938 79 901 69Z" />
    <path fill="#263d32" d="M12 82Q111 93 208 36Q156 79 71 104L67 166Q123 169 211 130Q186 147 158 164L89 181 80 228L77 192 69 201 72 178 64 166 63 122 49 108Z" />
    <path fill="none" stroke="#768267" strokeWidth="4" opacity=".65" d="M21 409Q30 307 24 155Q42 82 48 22M72 335L69 167Q86 74 148 44M98 161Q155 145 192 118M972 331Q961 220 970 121Q964 57 910 41" />
    {mossX.map((x,i)=><path key={x} fill={i<9 ? "#2e504d" : "#496957"} d={`M${x} ${i<9?170-i*4:82-(i-9)*6}l8 -5 4 18 -4 -4 -2 17 -4 -8Z`} />)}
    <path fill="#192637" d="M39 186Q31 186 29 202L30 217 22 242 37 231 44 215 47 198Z M702 120Q704 100 720 91L730 91Q723 70 744 55L764 50Q742 69 744 90L779 98 751 102 758 122 738 108Q710 105 703 123Z" />
    <path fill="#c5d8d0" d="M715 97L735 85Q730 71 743 61Q739 85 750 95L763 96 749 100 749 107 735 103 715 104Z M911 145Q929 147 937 168L940 183 934 193 931 178 923 172 922 155Z" />
    <path fill={`url(#${id}-bear)`} stroke="#263830" strokeWidth="4" d="M108 426Q112 396 110 373Q93 345 101 311C110 262 142 244 184 236Q226 232 265 248L276 242Q273 225 283 225Q299 223 308 244L328 248Q347 227 356 240Q361 249 348 263Q348 294 325 311Q300 329 282 365L269 420 246 424 228 365 203 359 198 408 186 427H171L169 395 152 414 126 436Z" />
    <path fill="#69716a" d="M297 258Q317 251 335 259L334 268 322 265 312 280 311 295Q298 298 294 288L299 272 291 268Z" />
    <path fill="#161a17" d="M300 283Q309 278 315 284Q314 292 305 293Z M305 262L310 259 313 263 309 267Z M327 265L333 262 334 268 330 272Z" />
    <path fill="none" stroke="#3f4841" strokeWidth="4" strokeLinecap="round" d="M121 291Q144 258 187 252M182 362Q196 385 187 411 M252 352Q244 374 254 404 M312 302Q322 300 334 288" />
    <path d="M0 439Q171 407 332 441Q475 423 630 440Q790 426 849 405Q899 390 946 375L1000 351V500H0Z" fill="#151e17" />
    <path fill="#313e31" d="M894 406Q907 373 899 330L905 322 912 375 926 362 924 315 932 313 942 352 954 345 959 296 967 296 979 370 999 358V432Z" />
    {grassX.map((x,i)=><path key={x} transform={`translate(${x} ${452 + i%5*5}) scale(${.78+i%4*.09} ${.58+i%7*.13})`}
      fill={(x < 818 ? ["#19382a","#365745","#284837"] : ["#172d20","#2b4230","#1d3527"])[i%3]} d="M-10 1Q-14-19-34-59Q-13-43-4-21Q-7-49-14-75Q3-49 5-23Q12-46 26-64Q20-36 13-16Q29-34 42-40L22 0Z" />)}
    <Legend y={100} width={397} size={86} ink="#dce8de">FLORIDA</Legend>
    <Legend y={465} width={369} size={38} ink="#e0e9de">CONSERVE WILDLIFE</Legend>
    <rect x="10" y="8" width="980" height="484" rx="26" stroke={`url(#${id}-rim)`} strokeWidth="10" fill="none" />
  </SeriesPlate>;
}
