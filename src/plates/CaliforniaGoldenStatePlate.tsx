"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function CaliforniaGoldenStatePlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="California" field="#cec3ab"
    serial={{ ink: "#162253", start: 80, end: 925, top: 200, bottom: 403, weight: 24 }} wells={[[47,55,125,52],[830,55,125,52]]}>
    <rect x="24" y="24" width="952" height="452" rx="25" fill="none" stroke="#806442" strokeOpacity="0.45" strokeWidth="5" />
    <rect x="0" y="111" width="1000" height="7" fill="#b87932" rx="0" />
    <rect x="0" y="132" width="1000" height="9" fill="#bc7827" rx="0" />
    <rect x="0" y="153" width="1000" height="17" fill="#c78021" rx="0" />
    <rect x="211" y="18" width="578" height="115" fill="#cec3ab" rx="0" />
    <circle cx="522" cy="68" r="60" fill="#e39c35" />
    <path d="M210 115H485M556 115H790M210 136H791" fill="none" stroke="#b66823" strokeWidth="5" />
    <Legend y={132} width={531} size={105} ink="#a52b1c" font="condensed">CALIFORNIA</Legend>
    <Legend y={463} width={373} size={34} ink="#936018" font="sans">The Golden State</Legend>
  </SeriesPlate>;
}
