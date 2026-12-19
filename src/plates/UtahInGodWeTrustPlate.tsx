"use client";

import { PLATE_SERIF, Star } from "../internal/BaselinePlate.js";
import type { PlateProps } from "../types.js";
import VariantPlate, { Bead, Serial } from "../internal/VariantPlate.js";

export default function UtahInGodWeTrustPlate(props: PlateProps) {
  return <VariantPlate {...props} jurisdiction="Utah" background="#f1f1f2">
    <Bead />
    <g transform="translate(62 121)">
      {Array.from({ length: 7 }, (_, i) =>
        <path key={i} transform={`translate(0 ${i * 24})`} d="M0 4Q68 -9 131 11T213 20V32Q195 42 131 23T0 16Z" fill="#cb162a" />)}
      <path fill="#103988" d="M0 4Q59 -7 98 4V87Q58 79 0 88Z" />
      {Array.from({ length: 9 }, (_, row) => Array.from({ length: row % 2 ? 5 : 6 }, (_, i) =>
        <Star key={row * 6 + i} x={8 + 16 * i + row % 2 * 8} y={7 + 9 * row} size={6.5} fill="#fff" />))}
    </g>
    <g fontFamily={PLATE_SERIF} fontWeight="bold" textAnchor="middle">
      <text x="504" y="130" fontSize="126" textLength="241" lengthAdjust="spacingAndGlyphs" fontStyle="italic" fill="#c11320">Utah</text>
      <text x="164" y="336" fontSize="38" fill="#14367a">In <tspan fontSize="52">GOD</tspan> We</text>
      <text x="164" y="391" fontSize="54" fill="#14367a">TRUST</text>
      <text x="500" y="465" fontSize="43" letterSpacing="3" fill="#bf1723">UNITED WE STAND</text>
    </g>
    <Serial plate={props.plate} start={305} end={960} top={184} bottom={413} ink="#091550" weight={33} />
  </VariantPlate>;
}
