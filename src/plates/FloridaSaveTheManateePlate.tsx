"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Waves } from "../internal/Landscape.js";

export default function FloridaSaveTheManateePlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Florida" field={["#f6df64", "#78c1e1", "#4098b7", "#ced5be"]}
    serial={{ ink: "#131315", start: 58, end: 941, top: 145, bottom: 369, weight: 26, reserveGap: true, gap: [395, 617] }} wells={[[837,37,118,66]]}>
    <path fill="#efdf6e" d="M0 0H1000V125H0Z" />
    <Waves y={153} ink="#2787ae" /><Waves y={216} ink="#71bde2" /><Waves y={363} ink="#afd3cd" />
    <g fill="#a5b7b2" stroke="#385d73" strokeWidth="6">
      <path d="M523 308Q629 332 598 163Q570 89 479 127Q408 157 434 242Q437 297 498 287L461 356Q489 390 523 308Z" />
      <ellipse cx="492" cy="215" rx="69" ry="74" /><ellipse cx="490" cy="244" rx="49" ry="33" />
      <path fill="#344654" d="M458 201h9v8h-9ZM511 201h9v8h-9ZM465 241Q491 230 517 241Q488 253 465 241Z" />
    </g>
    <path fill="#4f723a" d="M63 462L41 350L95 428L94 313L126 419L154 382L129 468ZM882 473L828 372L904 443L889 335L923 401L975 307L943 471Z" />
    <Legend y={100} width={399} size={76} ink="#131315">FLORIDA</Legend>
    <Legend y={453} width={502} size={52} ink="#131315">Save the Manatee</Legend>
  </SeriesPlate>;
}
