"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Star } from "../internal/BaselinePlate.js";

export default function IndianaInGodWeTrustPlate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Indiana" field={["#414ba4", "#28328a", "#131d6e", "#071481", "#203b8c"]}
    serial={{ ink: "#fff", start: 525, end: 944, top: 146, bottom: 346, weight: 33, square: true }} wells={[[33,28,112,84],[851,35,121,91],[855,401,110,69]]}>
    <path fill="#b71e20" d="M318 329Q494 358 673 338T1000 335V500H207Z" />
    <path fill="#ece8d7" d="M371 347Q551 401 777 400L1000 373V500H895Q741 423 356 386Z" />
    <path fill="#f6eee1" d="M246 423Q501 469 773 460L999 475V500H228Z" />
    <path fill="#122d82" d="M0 347Q224 339 357 367L459 394L434 426L378 458L417 483L0 500Z" />
    <path fill="#0d153c" d="M195 377Q371 391 418 365L460 395L431 421L346 403Z" />
    {[[68,374],[211,386],[111,423],[240,432],[38,444],[183,478]].map(([x,y]) => <Star key={x} x={x} y={y} size={51} fill="#d4e5ef" />)}
    <rect x="12" y="10" width="976" height="479" rx="34" stroke="#f5efe3" strokeWidth="22" fill="none" />
    <rect x="284" y="461" width="423" height="22" fill="#f2e9dc" />
    <Legend x={425} y={225} width={58} size={108} ink="white">L</Legend>
    <Legend x={425} y={351} width={57} size={111} ink="white">J</Legend>
    <Legend y={103} width={452} size={99} ink="#fff" font="serif">INDIANA</Legend>
    <Legend y={171} width={50} size={38} ink="#fff" font="serif" x={140}>IN</Legend>
    <Legend y={237} width={207} size={80} ink="#fff" font="serif" x={143}>GOD</Legend>
    <Legend y={246} width={81} size={41} ink="#fff" font="serif" x={289}>WE</Legend>
    <Legend y={320} width={293} size={76} ink="#fff" font="serif" x={188}>TRUST</Legend>
  </SeriesPlate>;
}
