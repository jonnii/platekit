"use client";

import { useId } from "react";
import type { PlateProps } from "../types.js";
import { OREGON_SCENIC_DIES } from "../internal/oregonScenicDies.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Pine } from "../internal/BaselinePlate.js";

const forest = [[69,-72,281],[170,-60,248],[288,-75,305],[409,-51,372],[510,120,210],[562,131,247],[625,93,299],[677,79,351],[803,-25,377],[900,-23,437],[961,-60,467]];
const roses = [[886,437,1.33],[808,397,.91],[709,409,.61],[747,221,.7],[805,289,.7],[627,472,.68],[942,466,.55],[773,463,.36]];

function Rose({ x, y, scale, id }: { x: number; y: number; scale: number; id: string }) {
  return <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path fill="#465944" d="M-87 14Q-104 10-118-13Q-91-18-77-1ZM63 24Q101 6 111 24Q81 45 64 42Z M45-58Q68-87 94-88Q87-65 64-46Z" />
    <path fill={`url(#${id}-rose)`} stroke="#ca858f" strokeWidth="3" d="M-73 12Q-98-8-76-33Q-80-59-44-61Q-35-79-4-71Q25-87 49-62Q76-70 86-36Q105-21 87 8Q95 39 62 48Q57 72 24 68Q2 83-25 61Q-52 71-65 48Q-92 37-73 12Z" />
    <path fill="none" stroke="#e09ca7" strokeWidth="3.5" opacity=".8" d="M-76 2Q-66-27-38-30Q-52-54-27-60Q-3-62 2-49Q16-67 38-56L51-43Q77-50 83-24M-64-5Q-37-24-22-12Q-28-38-9-46Q12-51 32-31Q55-33 66-12Q73 8 56 29M-77 25Q-56 47-41 31Q-67 15-39-1Q-15-7-8 13Q-20 38-44 26Q-37 52-8 58Q11 43 4 23Q19 31 34 25Q58 20 49-2Q37-14 24-5Q21-30 2-30Q-12-27-15-14 M-4-11Q11-24 18-7Q20 5 5 11Q-6 7-4-2Q3-9 10-3M73 17Q81 40 52 45Q53 63 27 63Q8 58 4 53" />
  </g>;
}

export default function OregonZooPlate(props: PlateProps) {
  const id = useId();
  return <SeriesPlate {...props} jurisdiction="Oregon" field={["#b4cba6", "#8aa57c", "#403b34"]}
    serial={{ ink: "#fffdf5", stampedFace: OREGON_SCENIC_DIES, start: 313, end: 955, top: 130, bottom: 375, weight: 25 }} wells={[[60,391,132,75],[819,391,128,75]]}>
    <defs>
      <linearGradient id={`${id}-elephant`} x2=".78" y2="1"><stop stopColor="#a39087" /><stop offset=".4" stopColor="#82706e" /><stop offset=".73" stopColor="#a18c83" /><stop offset="1" stopColor="#5b4e50" /></linearGradient>
      <radialGradient id={`${id}-rose`} cx=".35" cy=".32" r=".77"><stop stopColor="#bd576f" /><stop offset=".72" stopColor="#c66a7d" /><stop offset="1" stopColor="#ad5269" /></radialGradient>
      <pattern id={`${id}-wrinkles`} width="12" height="11" patternUnits="userSpaceOnUse" patternTransform="rotate(-17)"><path d="M2 10L7 5 8 1M4 8L1 6M7 5L11 6" stroke="#51464a" strokeOpacity=".14" strokeWidth="1.4" fill="none" /></pattern>
      <path id={`${id}-trunk`} d="M24 39Q134 57 186 45Q250 40 281 92Q311 135 326 188Q335 234 371 278Q412 331 457 307Q491 280 525 236Q550 202 596 177Q633 157 673 179L707 210 706 232Q669 239 656 212Q642 202 621 215Q573 250 547 297Q507 376 425 383Q348 390 269 343L253 361Q253 420 249 466Q240 472 224 443L180 394 151 362 25 344Z" />
    </defs>
    <path fill="none" stroke="#568a67" strokeWidth="8" opacity=".55" d="M89 0Q70 96 0 133 M231 0Q208 121 96 170T-17 351 M342 0Q336 108 240 156Q174 190 153 265 M450 0Q424 113 325 179 M567 0Q536 119 420 154Q303 206 301 277 M650 0Q637 89 560 154Q486 231 468 289 M735 0Q701 159 611 183 M801 0Q777 114 721 238 M914 0Q894 148 817 237 M997 73Q949 264 845 293 M995 238Q960 274 921 274 M1000 294Q927 353 863 342 M1000 366Q949 378 904 364" />
    <path d="M10 369Q177 348 374 366Q563 358 693 372Q851 340 992 347V495H10Z" fill="#444039" />
    {forest.map(([x,y,size],i)=><Pine key={x} x={x} y={y} size={size} fill={i%3===0?"#45513f":"#343d31"} />)}
    <use href={`#${id}-trunk`} fill={`url(#${id}-elephant)`} stroke="#6d5b58" strokeWidth="4" />
    <path fill="#796666" d="M24 123Q67 116 99 102Q151 91 180 123Q209 109 238 136Q221 167 218 207Q215 248 186 278Q140 316 94 274Q57 247 24 234Z" />
    <path fill="none" stroke="#b49c90" strokeWidth="4" opacity=".68" d="M24 130Q85 116 101 105Q138 89 182 119M182 123Q205 137 218 159M232 211Q245 182 268 185Q282 193 291 209M241 230Q257 210 274 216M243 250Q260 237 280 238M306 170Q288 154 278 155M305 205Q324 256 352 281M281 327Q311 352 354 355M376 369Q431 384 483 357M511 327Q571 233 621 204" />
    <use href={`#${id}-trunk`} fill={`url(#${id}-wrinkles)`} />
    <path fill="#56494b" d="M244 230Q260 216 278 222Q266 236 248 238Z" /><ellipse cx="262" cy="227" rx="5.5" ry="4.5" fill="#302925" />
    <path d="M238 342Q240 389 242 448" stroke="#ba8b8d" strokeWidth="10" strokeLinecap="round" />
    {roses.map(([x,y,scale])=><Rose key={x} x={x} y={y} scale={scale} id={id} />)}
    <Legend y={102} width={345} size={99} ink="#fffdf5" font="serif" outline="#414741">Oregon</Legend>
    <Legend x={113} y={241} width={104} size={152} weight={500} ink="#fffdf5">O</Legend>
    <Legend x={113} y={372} width={101} size={151} weight={500} ink="#fffdf5">Z</Legend>
    <Legend y={455} width={348} size={65} weight={500} ink="#fffdf5">Oregon Zoo</Legend>
    <rect x="15" y="14" width="970" height="472" rx="24" fill="none" stroke="#f7f6f0" strokeWidth="26" />
  </SeriesPlate>;
}
