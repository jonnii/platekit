"use client";

import type { PlateProps } from "../types.js";
import MichiganSpecialty from "../internal/MichiganSpecialty.js";
import { Anchor } from "../internal/Landscape.js";

export default function MichiganMarineCorpsVeteranPlate(props: PlateProps) {
  return <MichiganSpecialty {...props} series="veteran" footer="VETERAN" color="#15151a">
    <g transform="translate(193 269)">
      <circle r="105" fill="#f3de91" stroke="#968124" strokeWidth="8" />
      <circle r="102" fill="#171337" stroke="#e8cf78" strokeWidth="10" strokeDasharray="3 4" />
      <circle r="95" stroke="#fff8be" strokeWidth="4" fill="none" />
      <circle r="67" fill="#cb1424" stroke="#f7e1b9" strokeWidth="4" />
      <g transform="rotate(46)"><Anchor x={0} y={5} size={112} ink="#dfb84e" /></g>
      <circle cy="12" r="23" fill="#f3eacd" stroke="#55432b" strokeWidth="3" />
      <path d="M-21 4H21M-22 13H22M-18 21H18M0 -10Q-24 12 0 34Q24 12 0 -10Z" stroke="#665e48" fill="none" strokeWidth="3" />
      <path d="M-45 -26L-8 -31L5 -44L14 -32L45 -27L12 -23L-2 -11L-13 -22Z" fill="#b98f24" stroke="#745225" strokeWidth="3" />
      <g fontFamily="serif" fontWeight="bold" fill="#fff" fontSize="18" textAnchor="middle">
        {Array.from("UNITED STATES", (letter, i) =>
          <text key={i} y="-73" transform={`rotate(${i * 10.4 - 62.4})`}>{letter}</text>)}
        {Array.from("MARINE CORPS", (letter, i) =>
          <text key={i} y="87" transform={`rotate(${61.6 - i * 11.2})`}>{letter}</text>)}
      </g>
    </g>
  </MichiganSpecialty>;
}
