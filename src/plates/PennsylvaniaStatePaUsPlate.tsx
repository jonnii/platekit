"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";

export default function PennsylvaniaStatePaUsPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Pennsylvania" field={["#133479", "#e1e5e3", "#dcddda", "#dedfdc", "#dfae09"]}
    serial={{ ink: "#152a54", start: 47, end: 956, top: 139, bottom: 365, weight: 26, gap: [400, 478], split: [3, 4], separator: <path d="M414 211h64l-15 59h-34Z" fill="#192956" /> }} wells={[[43,35,128,81]]}>
    <rect x="19" y="19" width="962" height="462" rx="30" fill="none" stroke="#3f4352" strokeWidth="9" />
    <Legend y={86} width={501} size={70} ink="#fff" font="serif">PENNSYLVANIA</Legend>
    <Legend y={451} width={502} size={53} ink="#152a54" font="serif">WWW.STATE.PA.US</Legend>
  </SeriesPlate>;
}
