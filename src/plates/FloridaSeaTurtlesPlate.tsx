"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Waves } from "../internal/Landscape.js";

export default function FloridaSeaTurtlesPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Florida" field={["#108ac4", "#59b2d5", "#e5dace", "#ddd2b7"]}
    serial={{ ink: "#131315", start: 83, end: 924, top: 145, bottom: 369, weight: 26, reserveGap: true, gap: [390, 610] }} wells={[[837,37,118,66]]}>
    <Waves y={158} ink="#dcd4c3" />
    <g fill="#414234" stroke="#272822" strokeWidth="4" transform="translate(45 22) scale(.91) rotate(-12 500 257)">
      <path d="M462 231Q390 134 393 197L463 280ZM538 231Q620 156 602 211L535 281ZM465 293L430 353L499 310L543 361L536 288Z" />
      <ellipse cx="500" cy="174" rx="22" ry="27" /><ellipse cx="500" cy="258" rx="51" ry="69" />
      <path d="M500 191V325M461 213L500 241L542 213M450 255L500 284L550 255M456 299L500 314L542 299" stroke="#aca48c" fill="none" />
    </g>
    <Legend y={100} width={399} size={76} ink="#131315">FLORIDA</Legend>
    <Legend y={453} width={613} size={38} ink="#131315">HELPING SEA TURTLES SURVIVE</Legend>
  </SeriesPlate>;
}
