"use client";

import { PLATE_SERIF, Star } from "../internal/BaselinePlate.js";
import type { PlateProps } from "../types.js";
import VariantPlate, { Bead, Serial } from "../internal/VariantPlate.js";

export default function UtahInGodWeTrustPlate(props: PlateProps) {
  return <VariantPlate {...props} jurisdiction="Utah" background="#f1f1f2">
    <Bead />
    <g transform="translate(59 109) scale(1 1)">
      {Array.from({ length: 7 }, (_, i) =>
        <path key={i} transform={`translate(0 ${i * 20.6})`} d="M0 6C47 -7 90 5 127 22C153 5 176 33 213 35V45C178 45 151 18 128 33C88 17 46 6 0 17Z" fill="#cb162a" />)}
      <path fill="#103988" d="M0 6Q50 -8 98 10V85Q52 70 0 79Z" />
      {Array.from({ length: 9 }, (_, row) => Array.from({ length: row % 2 ? 5 : 6 }, (_, i) =>
        <Star key={row * 6 + i} x={8 + 16 * i + row % 2 * 8} y={11 + 7.5 * row} size={5.7} fill="#fff" />))}
    </g>
    <g fontFamily={PLATE_SERIF} fontWeight="bold" textAnchor="middle">
      <text x="480" y="134" fontSize="126" textLength="241" lengthAdjust="spacingAndGlyphs" fontStyle="italic" fill="#c11320">Utah</text>
      <text x="164" y="336" fontSize="38" fill="#14367a">In <tspan fontSize="52">GOD</tspan> We</text>
      <text x="164" y="391" fontSize="54" fill="#14367a">TRUST</text>
      <text x="500" y="473" fontSize="43" letterSpacing="3" fill="#bf1723">UNITED WE STAND</text>
    </g>
    <Serial plate={props.plate} start={308} end={964} top={182} bottom={414} ink="#091550" weight={31} />
  </VariantPlate>;
}
