"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Flag } from "../internal/Landscape.js";

export default function VirginiaUnitedWeStandPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Virginia" field="#fcfdfd"
    serial={{ ink: "#153b83", start: 61, end: 766, top: 158, bottom: 360, weight: 21 }} wells={[[53,65,98,30],[842,65,98,30]]}>
    <rect x="0" y="0" width="1000" height="96" fill="#152a54" rx="0" />
    <rect x="0" y="100" width="1000" height="11" fill="#b32227" rx="0" />
    <Legend y={81} width={453} size={83} ink="#fff" font="serif">VIRGINIA</Legend>
    <g transform="translate(784 157) rotate(-10) scale(.18 .3)">
      <Flag />
    </g>
    <path fill="none" d="M783 153L825 386" stroke="#705837" strokeWidth="6" />
    <path fill="none" d="M12 443H242M758 443H988" stroke="#153b83" strokeWidth="11" />
    <path fill="none" d="M12 417H242M758 417H988" stroke="#b32227" strokeWidth="9" />
    <Legend y={456} width={483} size={49} ink="#152a54" font="serif">UNITED WE STAND</Legend>
  </SeriesPlate>;
}
