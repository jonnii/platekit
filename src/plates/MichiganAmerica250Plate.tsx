"use client";

import type { PlateProps } from "../types.js";
import SeriesPlate, { Legend } from "../internal/SeriesPlate.js";
import { Star } from "../internal/BaselinePlate.js";

export default function MichiganAmerica250Plate(props: PlateProps) {
  return <SeriesPlate {...props} jurisdiction="Michigan" field="#cd143c"
    serial={{ ink: "#fff", start: 156, end: 943, top: 125, bottom: 347, weight: 33, split: [2, 3], gap: [375, 504] }} wells={[[833,401,122,72]]}>
    <path fill="#182f67" d="M0 0H157V500H0Z" />
    {[64,158,252].map(y => <Star key={y} x={78} y={y} size={75} fill="white" />)}
    <path d="M114 423Q154 411 207 426L452 454Q497 464 521 444Q555 419 593 433L957 474M123 371L453 404Q498 410 531 391Q554 375 599 383L965 426" stroke="white" fill="none" strokeWidth="20" />
    <path fill="#294381" stroke="white" strokeWidth="7" d="M23 400Q55 344 84 359Q106 368 83 399L40 445H87M131 380L91 433Q81 472 114 469Q150 466 141 436Q131 418 104 431" />
    <Legend y={89} width={456} size={64} ink="#fff" x={557}>MICHIGAN</Legend>
  </SeriesPlate>;
}
