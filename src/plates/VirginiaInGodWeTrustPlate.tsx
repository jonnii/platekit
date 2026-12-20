"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Star } from "../internal/BaselinePlate.js";

export default function VirginiaInGodWeTrustPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Virginia" field={["#00249c", "#1654bd", "#dfedff", "#fff", "#fafafa"]}
    serial={{ ink: "#102952", start: 151, end: 848, top: 156, bottom: 354, weight: 22 }}
    wells={[[55,65,98,30],[848,65,98,30]]}>
    <path fill="#73a6df" d="M0 149Q130 94 325 246L274 413L0 441Z" />
    <path fill="#d64250" opacity=".38" d="M266 244C555 97 681 302 1000 108V196C722 299 485 183 291 326Z
      M0 469Q114 390 256 401T516 343L693 300Q561 441 355 441T139 500H0ZM732 500Q802 460 1000 349V422L881 500Z" />
    {[44,101,155,215,275].map((x,i) => <Star key={x} x={x} y={218+i*29+i%2*33} size={44} fill="white" />)}
    <Legend y={118} width={554} size={64} ink="#fff" font="serif" weight={500}>IN GOD WE TRUST</Legend>
    <Legend y={454} width={466} size={89} ink="#102952" font="serif" weight={500}>VIRGINIA</Legend>
  </SeriesPlate>;
}
