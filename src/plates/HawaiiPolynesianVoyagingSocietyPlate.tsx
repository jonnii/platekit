"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Hills, Waves, Birds } from "../internal/Landscape.js";

export default function HawaiiPolynesianVoyagingSocietyPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Hawaii" field={["#476990", "#f6d69e", "#6b8599", "#13415b"]}
    serial={{ ink: "#f6f4f0", start: 324, end: 949, top: 135, bottom: 353, weight: 27 }} wells={[[840,23,127,93]]}>
    <Hills y={260} ink="#314566" /><Hills y={387} ink="#27344a" />
    <Waves y={410} ink="#468a9e" /><Waves y={459} ink="#1b6071" />
    <path d="M36 368H402L354 412H87Z" fill="#632f29" />
    <path fill="#b3393a" stroke="#fbcba6" strokeWidth="5" d="M93 344Q155 297 145 143L193 349ZM219 352Q303 274 293 98L337 347Z" />
    <path d="M49 410L87 126M72 162L24 129L80 134L46 82L88 115L101 56L117 115L159 94L121 135L174 163L116 150L112 210L87 148Z" stroke="#151f27" strokeWidth="14" />
    <Legend y={78} width={270} size={55} ink="#fff">HAWAII</Legend>
    <Legend y={436} width={264} size={34} ink="#fff">ALOHA STATE</Legend>
    <Legend y={471} width={505} size={29} ink="#fff">POLYNESIAN VOYAGING SOCIETY</Legend>
    <Birds x={311} y={44} ink="#fff" />
  </SeriesPlate>;
}
