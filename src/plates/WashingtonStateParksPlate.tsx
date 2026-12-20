"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend, Stack } from "../internal/SeriesPlate.js";
import { Hills, Forest } from "../internal/Landscape.js";

export default function WashingtonStateParksPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Washington" field={["#e4e8ee", "#fffffa", "#b0a49a", "#655240"]}
    serial={{ ink: "#19191e", start: 360, end: 952, top: 184, bottom: 397, weight: 21 }} wells={[[694,56,117,83],[811,56,117,83]]}>
    <Hills y={292} ink="#c49674" /><Hills y={348} ink="#917960" />
    <path fill="#273534" d="M0 0L72 0L193 216L257 392L416 500H0Z" />
    <path d="M55 0Q85 310 211 322Q182 372 224 394L166 500H235Q300 430 259 333Q117 276 90 0Z" fill="#dddfe9" />
    <Forest y={476} ink="#35403a" />
    <rect x="231" y="158" width="734" height="244" fill="#f9f8ef" opacity=".27" rx="85" />
    <Stack code="PK" ink="#111" x={289} size={89} />
    <Legend y={134} width={543} size={80} ink="#19191e" x={367} outline="#f5efef">WASHINGTON</Legend>
    <Legend y={463} width={373} size={55} ink="#fff" font="serif">State Parks</Legend>
  </SeriesPlate>;
}
