"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Hills } from "../internal/Landscape.js";

export default function TexasPanoramicPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Texas" field={["#205493", "#fff", "#fff", "#faffff", "#e6ebf5"]}
    serial={{ ink: "#172d53", start: 80, end: 940, top: 168, bottom: 333, weight: 24, gap: [440, 549], separator: <g transform="translate(448 204)">
      <path fill="#c62530" d="M0 32H31V0H54V20L89 28L98 49L68 62L65 88L47 78L31 56L18 61Z" />
    </g> }}>
    <path fill="#152a54" d="M45 58L95 88L175 69L131 102L47 108L94 91Z" />
    <circle cx="885" cy="59" r="30" fill="white" />
    <circle cx="870" cy="49" r="28" fill="#486492" />
    <Legend y={108} width={328} size={89} ink="#b32227" font="serif">TEXAS</Legend>
    <Hills y={464} ink="#152a54" />
    <rect y="416" width="1000" height="84" fill="#152a54" />
    <path d="M185 427L210 344H218L244 427M199 383H230M195 402L224 383M233 402L202 383M186 426L234 403M241 426L195 403"
      fill="none" stroke="#152a54" strokeWidth="7" />
    <Legend y={460} width={441} size={29} ink="#fff" font="sans">THE LONE STAR STATE</Legend>
    <path fill="#152a54" d="M441 420L469 396L447 362L480 385L495 340L511 382L543 361L589 380L557 387L548 426H532L519 403L485 409L460 433Z" />
  </SeriesPlate>;
}
