"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend, Stack } from "../internal/SeriesPlate.js";
import { Hills } from "../internal/Landscape.js";

export default function WashingtonBaldEaglePlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Washington" field={["#b97064", "#f4deb5", "#b56367"]}
    serial={{ ink: "#191821", start: 364, end: 951, top: 182, bottom: 395, weight: 22 }} wells={[[694,56,117,83],[811,56,117,83]]}>
    <Hills y={473} ink="#433441" />
    <path fill="#242126" d="M0 213L151 222L256 500H0Z" />
    <path fill="#f1e8d5" d="M0 278Q52 109 191 196L210 245L158 255L135 313L91 278L61 300L35 268Z" />
    <circle cx="134" cy="209" r="9" fill="#191821" />
    <path fill="#e7ab31" d="M157 209Q241 192 246 261L147 245Z" />
    <Stack code="WW" x={292} ink="#191821" size={83} />
    <Legend y={134} width={546} size={77} ink="#191821" x={346}>WASHINGTON</Legend>
    <Legend y={463} width={477} size={39} ink="#fff1b7" outline="#30252d" font="sans">Wild on Washington</Legend>
  </SeriesPlate>;
}
