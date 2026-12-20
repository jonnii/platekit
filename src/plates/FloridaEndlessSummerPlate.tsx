"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Waves } from "../internal/Landscape.js";

export default function FloridaEndlessSummerPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Florida" field={["#eee198", "#e25032", "#f5a945", "#e3c463"]}
    serial={{ ink: "#131315", start: 384, end: 961, top: 145, bottom: 369, weight: 26 }} wells={[[837,37,118,66]]}>
    <circle cx="225" cy="249" r="165" fill="#ffe57d" />
    <Waves y={356} ink="#e19450" /><Waves y={393} ink="#ffdf99" /><Waves y={430} ink="#cf8846" />
    <g fill="#252122">
      <ellipse cx="185" cy="231" rx="158" ry="43" transform="rotate(-24 185 231)" />
      <circle cx="138" cy="162" r="20" />
      <path d="M136 176Q98 179 99 235L121 262L128 316L154 372H177L157 350L151 310L187 274L164 207L197 229L209 214L171 182Z" />
    </g>
    <Legend y={100} width={399} size={76} ink="#131315">FLORIDA</Legend>
    <Legend y={453} width={502} size={52} ink="#131315">ENDLESS SUMMER</Legend>
  </SeriesPlate>;
}
