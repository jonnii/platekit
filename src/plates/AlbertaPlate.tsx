"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Pine } from "../internal/BaselinePlate.js";
import { Hills, Waves } from "../internal/Landscape.js";

export default function AlbertaPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Alberta" field={["#8ab4d4", "#f9fbff", "#d6e1ea", "#8badae"]}
    serial={{ ink: "#1b4694", start: 43, end: 957, top: 146, bottom: 366, weight: 28, gap: [386, 520], reserveGap: true, split: [3, 4] }}>
    <Hills y={253} ink="#a2b4c9" />
    <path fill="#e4ecf3" d="M0 111L182 233L269 178L372 241L566 138L682 218L789 161L1000 300V395H0Z" />
    <path fill="#b3bac3" d="M0 119L213 275L268 212L417 388L576 144L620 265L754 398H279L0 368Z" />
    <Waves y={414} ink="#36948e" />
    <path d="M660 427L1000 371V500H581Z" fill="#a9987c" />
    {[829,881,916,945,971].map(x => <Pine key={x} x={x} y={195+x%135} size={212-x%135} fill="#a2a487" />)}
    <path fill="#168254" d="M404 312Q432 288 459 306L461 253L478 288L499 278L476 305Z" />
    {[0,72,144,216,288].map(a => <ellipse key={a} cx="455" cy="241" rx="14" ry="22" transform={`rotate(${a} 455 260)`} fill="#ebb8c8" stroke="#af5666" strokeWidth="3" />)}
    <circle cx="455" cy="260" r="9" fill="#dc9634" />
    <path fill="#143c88" d="M287 419H711L698 447L711 479H287L301 447Z" />
    <Legend y={111} width={377} size={107} ink="#17448c" font="script">Alberta</Legend>
    <Legend y={465} width={349} size={42} ink="#fff">STRONG AND FREE</Legend>
  </SeriesPlate>;
}
