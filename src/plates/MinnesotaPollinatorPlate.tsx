"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Star } from "../internal/BaselinePlate.js";

export default function MinnesotaPollinatorPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Minnesota" field={["#fcfce7", "#fff", "#f8f7eb", "#cfe3ac"]}
    serial={{ ink: "#161414", start: 306, end: 943, top: 154, bottom: 366, weight: 26 }} wells={[[36,389,115,84],[843,389,114,81]]}>
    <path d="M0 0H49L140 179L216 500H0Z" fill="#92ae36" />
    {Array.from({length: 24}, (_,i) => <Star key={i} x={24+i*37%126} y={31+19*i} size={60} fill={i%2?"#ac3a9f":"#d474ce"} />)}
    <g transform="rotate(26 191 222)">
      <ellipse cx="184" cy="205" rx="53" ry="25" fill="#e4e6cd" stroke="#a09c86" strokeWidth="4" />
      <ellipse cx="194" cy="232" rx="83" ry="45" fill="#efb21e" />
      <path d="M155 195V268M191 190V277M233 194V270" stroke="#242221" strokeWidth="22" />
      <circle cx="119" cy="231" r="30" fill="#242221" />
    </g>
    <path d="M842 72Q748 33 797 95Q813 125 849 89Q926 159 914 99Q896 68 842 72Z" fill="#ff771d" stroke="#17181c" strokeWidth="6" />
    <Legend y={90} width={440} size={93} ink="#161414" font="serif">Minnesota</Legend>
    <Legend y={90} width={171} size={27} ink="#161414" font="serif" x={175}>R E I N V E S T   I N</Legend>
    <Legend y={448} width={375} size={45} ink="#161414" font="serif">CRITICAL HABITAT</Legend>
  </SeriesPlate>;
}
