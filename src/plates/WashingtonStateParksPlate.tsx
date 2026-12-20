"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend, Stack } from "../internal/SeriesPlate.js";

const faces = [[201,251,258,300],[258,255,334,301],[320,269,399,327],[413,280,455,353],[463,285,521,347],[529,255,583,325],[585,225,624,292],[625,212,672,297],[687,181,744,263],[742,132,805,235],[793,125,844,220],[846,143,873,244],[903,119,938,217],[955,137,984,233]];

export default function WashingtonStateParksPlate(props: PlateProps) {
  const id = useId();
  return <SeriesPlate {...props} jurisdiction="Washington" field={`url(#${id}-sky)`}
    serial={{ ink: "#1d1a20", start: 373, end: 960, top: 183, bottom: 412, weight: 25 }} wells={[[694,56,117,83],[811,56,117,83]]}>
    <defs>
      <linearGradient id={`${id}-sky`} x2="0" y2="1"><stop stopColor="#bccdd5" /><stop offset=".42" stopColor="#e8e9e6" /><stop offset=".74" stopColor="#c7c2c2" /><stop offset="1" stopColor="#8b7780" /></linearGradient>
      <linearGradient id={`${id}-ridge`} x1=".6" y1=".23" x2=".49" y2=".95"><stop stopColor="#dcb171" /><stop offset=".42" stopColor="#b38963" /><stop offset=".68" stopColor="#887584" /><stop offset="1" stopColor="#514359" /></linearGradient>
      <linearGradient id={`${id}-fall`} x1=".27" y1=".2" x2=".66" y2=".82"><stop stopColor="#f7f6f6" /><stop offset=".56" stopColor="#e6e3ef" /><stop offset=".8" stopColor="#dedbf1" /><stop offset="1" stopColor="#b7abd6" /></linearGradient>
      <linearGradient id={`${id}-water`} x2="0" y2="1"><stop stopColor="#888296" /><stop offset=".31" stopColor="#917e89" /><stop offset=".64" stopColor="#9a6863" /><stop offset="1" stopColor="#56333b" /></linearGradient>
      <linearGradient id={`${id}-woods`} x2=".9" y2="1"><stop stopColor="#182c26" /><stop offset=".47" stopColor="#123329" /><stop offset="1" stopColor="#245745" /></linearGradient>
    </defs>
    <path fill="#eeedf0" opacity=".88" d="M104 15Q134 0 191 10Q213 31 259 24Q303 38 333 34Q358 52 397 55Q399 16 421 8Q448 8 466 0H523Q549 32 574 19Q588 9 613 24Q627 48 665 28Q722 32 748 9Q781 21 788 33Q840 46 893 34L995 63V255L898 218 851 220 799 191 746 198 688 171 629 169 568 181 515 150 470 151 409 147 352 119 276 132 221 93 153 90Z" />
    <path fill="#dbc7ae" d="M162 233Q184 247 224 248L258 262 286 257 324 277 365 275 412 276 466 308 501 299 551 319 588 345 636 343 687 385V452H121Z" />
    <path fill={`url(#${id}-ridge)`} d="M238 403L274 383 305 378 333 358 364 355 413 339 463 350 510 301 559 282 587 233 624 217 648 212 690 167 717 177 751 135 790 119 812 137 835 130 859 117 878 132 904 114 923 133 948 120 976 151 993 142V435H238Z" />
    {faces.map(([x,y,ex,ey],i)=><path key={x} fill={i%3===0?"#e5d6c0":i%3===1?"#f0e4cd":"#a77751"} opacity=".81"
      d={`M${x} ${y}l17 -11 11 5 12 -16 7 22 -18 15 4 16L${ex} ${ey}l-24 -9 9 -11 -15 5 4 -20 -14 6 1 -12Z`} />)}
    <path fill={`url(#${id}-water)`} d="M133 413Q413 412 596 405Q806 406 999 417V500H134Z" />
    <path fill="#352950" d="M122 418Q194 383 226 390Q238 395 254 411L267 431 295 475 307 500H122Z M961 412L988 409 999 415V464L974 456 965 441 938 427Z" />
    <path fill="none" stroke="#e3bda5" opacity=".28" strokeWidth="5" d="M305 476Q432 460 580 452T970 460M450 438Q546 431 665 436M563 481Q738 476 980 482" />
    <path fill="#2c2942" d="M32 0H102L112 42 129 100 137 144 155 190 176 242 180 270 203 314 222 336 197 350 236 369 264 403 242 439 247 485 260 500H0V7Z" />
    <path fill={`url(#${id}-fall)`} d="M31 0H64Q83 29 89 77L104 130Q111 165 125 198L136 254Q141 294 169 323L202 338 179 352 147 351 123 365 92 342 73 315 67 242 57 192 51 147 47 93 39 52Z" />
    <path fill="#f7f5f2" d="M35 0L50 0Q67 81 75 140L89 197 91 228 101 249 111 299 126 315 118 336 97 320 84 275 78 232 66 192 65 157 54 104Z M148 345Q176 333 207 341L219 353 187 366 205 374 241 388 245 402 217 410 234 425 220 440 226 458 246 468 224 489 223 500H198L201 481 213 467 197 454 203 437 218 424 209 415 217 395 184 383 173 367 150 362Z" />
    <path fill={`url(#${id}-woods)`} d="M0 0H28L35 35 31 50 39 60 33 77 43 94 39 108 51 128 44 143 55 163 48 176 59 201 50 222 61 242 54 264 69 281 66 306 80 321 78 335 96 345 99 367 117 381 123 409 145 424 149 448 171 467 182 500H0Z" />
    <path fill="none" stroke="#35614a" strokeWidth="7" opacity=".72" d="M12 496Q53 453 39 408M62 485Q81 444 52 381M113 491Q112 449 86 405M18 382Q18 356 43 323M19 312L41 289M13 279L39 254M10 220L32 189M11 159L29 126M8 74L24 51" />
    <Stack code="PK" ink="#1d1a20" x={322} size={112} />
    <Legend y={136} width={558} size={91} ink="#1d1a20" x={335}>WASHINGTON</Legend>
    <Legend y={480} width={247} size={49} ink="#231c23" font="condensed">State Parks</Legend>
  </SeriesPlate>;
}
