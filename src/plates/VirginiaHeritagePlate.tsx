"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function VirginiaHeritagePlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Virginia" field={["#c8eafa", "#f3fcff", "#fff"]}
    serial={{ ink: "#122f68", start: 215, end: 916, top: 164, bottom: 364, weight: 23 }}
    wells={[[50,411,98,30],[852,411,98,30]]}>
    <g stroke="#302d2a" strokeWidth="6">
      <path d="M13 209Q171 83 323 56T553 102M61 169L102 77M28 196L187 221" fill="none" />
      <path fill="#187944" d="M112 94Q91 43 143 37L131 65L167 55Q162 83 112 94M139 226Q165 184 196 202L182 218Z
        M311 58Q285 16 254 25Q265 56 311 58M308 72Q275 75 291 110ZM395 70Q423 25 451 51L423 76ZM486 86Q531 68 565 127Z" />
    </g>
    {[[178,73],[225,55],[336,58],[379,90],[433,76],[501,66]].map(([x,y]) =>
      <g key={x} transform={`translate(${x} ${y})`} fill="#fff" stroke="#777d73" strokeWidth="2">
        <path d="M0 -4C-33 -30 28 -34 4 -3C34 -27 39 27 5 4C26 36 -26 33 -4 3C-38 24 -33 -25 0 -4Z" />
        <circle r="6" fill="#b9ac43" />
      </g>)}
    <g fill="#c61726" stroke="#391e22" strokeWidth="5" strokeLinejoin="round">
      <path d="M91 186L107 284Q62 306 26 270L87 184Q103 123 157 110L194 88L181 130Q164 196 91 186Z" />
      <path d="M105 177Q23 163 40 43L59 72L59 32L77 66L87 38Q90 90 137 122Z" />
      <path d="M173 115L201 133L166 152L150 128Z" fill="#1f1b24" />
      <path d="M191 120L218 129L190 139Z" fill="#f57324" />
    </g>
    <circle cx="168" cy="126" r="4" fill="white" />
    <Legend y={465} width={486} size={103} ink="#c21d2e" font="serif">VIRGINIA</Legend>
  </SeriesPlate>;
}
