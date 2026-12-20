"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function WashingtonMusicPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Washington" field={["#e58e40", "#ffda36", "#efa547"]}
    serial={{ ink: "#191821", start: 79, end: 951, top: 182, bottom: 395, weight: 22 }} wells={[[694,56,117,83],[811,56,117,83]]}>
    <path fill="none" d="M0 124Q318 400 511 234T1000 139" stroke="#db8452" strokeWidth="4" />
    <path fill="none" d="M0 153Q318 429 511 263T1000 168" stroke="#db8452" strokeWidth="4" />
    <path fill="none" d="M0 182Q318 458 511 292T1000 197" stroke="#db8452" strokeWidth="4" />
    <path fill="none" d="M0 211Q318 487 511 321T1000 226" stroke="#db8452" strokeWidth="4" />
    <path fill="none" d="M0 240Q318 516 511 350T1000 255" stroke="#db8452" strokeWidth="4" />
    <Legend y={132} width={62} size={100} ink="#153b83" x={660}>♪</Legend>
    <Legend y={470} width={79} size={93} ink="#153b83" x={108}>♪</Legend>
    <Legend y={134} width={546} size={77} ink="#191821" x={346}>WASHINGTON</Legend>
    <Legend y={463} width={477} size={39} ink="#191821" font="sans">MUSIC MATTERS</Legend>
  </SeriesPlate>;
}
