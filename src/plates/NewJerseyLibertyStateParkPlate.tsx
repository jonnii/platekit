"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend, Stack } from "../internal/SeriesPlate.js";
import { Waves, Flag } from "../internal/Landscape.js";

export default function NewJerseyLibertyStateParkPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="New Jersey" field={["#fff276", "#fff5b2", "#fff"]}
    serial={{ ink: "#161414", start: 344, end: 843, top: 155, bottom: 364, weight: 26 }}>
    <g transform="translate(58 183) scale(.26 .28)"><Flag /></g>
    <path fill="#8c9478" d="M140 334L166 182L182 148L156 108L187 116L192 80L213 116L241 104L225 151L255 217L238 330Z" />
    <path d="M189 192L117 87L127 69L207 149Z" fill="#769083" />
    <path d="M109 90L94 61L118 28L137 75Z" fill="#e3a233" />
    <path d="M84 403V379H107V355H138V311H246V355H275V382H311V403Z" fill="#ab8765" />
    <Waves y={419} ink="#cadce6" />
    <Legend y={112} width={476} size={94} ink="#161414" font="serif">New Jersey</Legend>
    <Stack code="LS" ink="#1a1717" x={902} />
    <Legend y={454} width={431} size={52} ink="#161414" font="serif">Liberty State Park</Legend>
  </SeriesPlate>;
}
