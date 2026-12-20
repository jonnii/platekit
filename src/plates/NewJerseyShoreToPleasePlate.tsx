"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend, Stack } from "../internal/SeriesPlate.js";
import { Waves, Birds } from "../internal/Landscape.js";

export default function NewJerseyShoreToPleasePlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="New Jersey" field={["#fff276", "#fff5b2", "#fff"]}
    serial={{ ink: "#161414", start: 416, end: 937, top: 155, bottom: 364, weight: 26 }}>
    <path fill="#fff" stroke="#19171b" strokeWidth="8" d="M151 113H205L235 365H126Z" />
    <path fill="#bc193e" d="M147 122H208L221 266H137Z" />
    <path d="M136 142L145 95L178 79L211 95L224 142ZM33 399L147 359L220 376L284 356L356 406Z" />
    <Waves y={411} ink="#96c5e2" />
    <Birds x={65} y={425} ink="#181617" /><Birds x={791} y={414} ink="#181617" />
    <Legend y={112} width={476} size={94} ink="#161414" font="serif">New Jersey</Legend>
    <Stack code="SA" ink="#1a1717" x={369} />
    <Legend y={454} width={431} size={52} ink="#161414" font="script">Shore to Please</Legend>
  </SeriesPlate>;
}
