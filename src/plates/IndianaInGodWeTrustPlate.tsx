"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend, Stack } from "../internal/SeriesPlate.js";
import { Star } from "../internal/BaselinePlate.js";

export default function IndianaInGodWeTrustPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Indiana" field={["#53599f", "#253573", "#151e64", "#213178", "#e4d8bb"]}
    serial={{ ink: "#fff", start: 510, end: 967, top: 125, bottom: 353, weight: 28, square: true }} wells={[[33,28,112,84],[851,35,121,91],[855,401,110,69]]}>
    <path d="M0 407Q185 309 525 343T1010 357V409Q814 449 576 387T0 447Z" fill="#b52130" />
    <path d="M0 435Q175 328 491 368T1010 395V428Q836 469 562 406T0 460Z" fill="#fffde6" />
    <path d="M0 475Q167 394 470 392T972 452V481L439 423Q123 415 0 496Z" fill="#b52130" />
    <path d="M0 354Q253 298 510 412L0 522Z" fill="#192969" />
    {[[48,404],[150,403],[257,401],[362,412],[227,447],[122,459]].map(([x,y]) => <Star key={x} x={x} y={y} size={42} fill="#fff" />)}
    <Stack code="LJ" ink="white" x={423} />
    <Legend y={103} width={486} size={95} ink="#fff" font="serif">INDIANA</Legend>
    <Legend y={191} width={70} size={38} ink="#fff" font="serif" x={103}>IN</Legend>
    <Legend y={257} width={208} size={80} ink="#fff" font="serif" x={132}>GOD</Legend>
    <Legend y={260} width={79} size={41} ink="#fff" font="serif" x={266}>WE</Legend>
    <Legend y={325} width={262} size={66} ink="#fff" font="serif" x={162}>TRUST</Legend>
  </SeriesPlate>;
}
