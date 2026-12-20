"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Stamp } from "../internal/VariantPlate.js";

export default function OregonPacificWonderlandPlate(props: PlateProps) {
  const ink = "#ffce08";
  return (
    <SeriesPlate {...props} jurisdiction="Oregon" field="#20396f" rim="#efd16a"
      serial={{ ink, start: 441, end: 960, top: 149, bottom: 357, weight: 37 }} wells={[[42,393,121,76],[841,393,120,76]]}>
      <path fill={ink} d="M80 57L92 58L100 65L125 62L150 65L151 77L146 81L149 95L144 104L78 106L77 95L72 94Z" />
      <Legend x={111} y={87} width={64} size={32} weight={850} ink="#29324b">OR</Legend>
      <Legend x={123} y={103} width={45} size={18} weight={750} ink="#29324b">150</Legend>
      <Stamp text="OREGON" ink={ink} top={49} height={54} width={366} />
      <g data-lettering="OA" aria-label="OA"><g fill={ink} fillRule="evenodd">
        <path d="M112 149C76 149 57 185 57 248C57 313 78 353 112 353C148 353 168 313 168 248C168 184 148 149 112 149ZM112 177C129 177 137 202 137 248C137 295 129 323 112 323C94 323 87 294 87 248C87 202 95 177 112 177Z" />
        <path d="M183 352L221 151H256L292 352H260L251 322H223L216 352ZM228 298H247L238 227Z" />
      </g></g>
      <rect x="346" y="229" width="49" height="30" fill={ink} />
      <Legend y={446} width={522} size={43} weight={620} ink={ink}>PACIFIC WONDERLAND</Legend>
    </SeriesPlate>
  );
}
